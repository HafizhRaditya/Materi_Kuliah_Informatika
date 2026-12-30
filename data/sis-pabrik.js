/* ============================================================
   sis-pabrik.js — materi Sistem Manufaktur Industri
   (mata kuliah pilihan Teknik Komputer)

   Mata kuliah ini TIDAK ada di Informatika. Silabus resminya
   tidak ditemukan di dokumen kurikulum yang dibaca, jadi pokok
   bahasannya disusun dari nama dan uraian mata kuliahnya
   (perancangan, implementasi, dan pengujian sistem produksi),
   dengan rujukan:

     - IEC 61131-3 (bahasa pemrograman PLC)
     - ISA-95 (tingkat otomasi), ISA-18.2 (alarm), ISA-101
       (layar operator)
     - Montgomery, "Introduction to Statistical Quality Control"
     - ISO 20816 (getaran mesin)

   Modbus dan OPC UA sudah dibahas di komunikasi-data.js, MTBF
   di uji-siskom.js, dan PID di sistem-kendali.js, jadi di sini
   tidak diulang. Angka pabrik di contoh kode adalah angka buatan.
   ============================================================ */

TOPICS.push({
  id: 'pabrik-plc',
  judul: 'PLC & Diagram Tangga: Siklus Pindai, Pengunci & Tombol Darurat',
  kategori: 'sis-pabrik',
  tag: ['PLC', 'ladder', 'diagram tangga', 'siklus pindai', 'pengunci', 'normally closed', 'timer TON', 'IEC 61131'],
  ringkas: 'Komputer yang membosankan dengan sengaja: ia membaca, menghitung, menulis, dan mengulanginya selama 20 tahun.',

  fungsi: `**Mengendalikan mesin dengan program yang bisa dibaca teknisi listrik, dan tetap aman saat kabelnya putus.**

Terpakai di:

- **Ban berjalan**, mesin kemas, dan lift
- **Pengolahan air** dan lampu lalu lintas
- **Wahana** di taman bermain
- **Gedung**: pompa, genset, dan pintu`,

  feynman: {
    inti: `Bayangkan penjaga yang sangat patuh. Setiap seperseratus detik ia melakukan hal yang sama: **melihat** semua tombol dan sensor, mencatatnya di kertas, **membaca** aturannya dari atas ke bawah memakai catatan itu, lalu **menggerakkan** semua sakelar sekaligus. Ulangi.

Ia tidak pernah melihat tombol di tengah-tengah membaca aturan. Kalau kamu menekan tombol sebentar saat ia sedang membaca, dan melepasnya sebelum ia melihat lagi, **ia tidak akan pernah tahu**.

Kenapa cara kaku ini dipakai? Karena mudah diramal. Teknisi jam tiga pagi bisa melihat layarnya dan tahu persis kenapa motornya tidak menyala: "Kontak nomor tiga terbuka. Pintunya belum tertutup."

Aturannya digambar seperti tangga. Setiap anak tangga adalah kalimat: "**kalau** ini **dan** itu, **maka** nyalakan yang itu."`,
    istilah: [
      { awam: 'baca, hitung, tulis, ulangi', teknis: 'siklus pindai (scan cycle)' },
      { awam: 'salinan keadaan masukan saat dibaca', teknis: 'tabel citra masukan' },
      { awam: 'program berbentuk anak tangga', teknis: 'ladder diagram' },
      { awam: 'keluaran yang menahan dirinya sendiri', teknis: 'pengunci (latch, seal-in)' },
      { awam: 'kontak yang tersambung saat tidak ditekan', teknis: 'normally closed (NC)' }
    ],
    uji: [
      'Kenapa tombol berhenti memakai kontak yang tersambung saat **tidak** ditekan?',
      'Kenapa sinyal 5 milidetik bisa tidak terlihat oleh PLC?',
      'Apa yang terjadi kalau dua anak tangga menulis ke keluaran yang sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis program start–stop dengan pengunci, menambah timer, dan mengujinya dengan kabel yang sengaja dicabut.',
    alat: ['Simulator PLC gratis (OpenPLC atau yang sejenis)', 'Dua tombol dan satu LED', 'ESP32 atau Arduino sebagai PLC'],
    langkah: [
      { judul: 'Daftar masukan dan keluarannya', isi: 'Alamat, nama, dan keadaannya saat tidak ada apa-apa.' },
      { judul: 'Tulis kalimatnya', isi: '"Motor menyala kalau mulai ditekan atau sudah menyala, dan berhenti tidak ditekan."' },
      { judul: 'Gambar anak tangganya', isi: 'Seri berarti dan, paralel berarti atau.' },
      { judul: 'Tambah timer', isi: 'Motor kedua menyala 5 detik sesudah yang pertama.' },
      { judul: 'Cabut kabelnya satu per satu', isi: 'Mesinnya harus berhenti, bukan berjalan terus.' }
    ],
    cek: [
      'Kabel putus selalu berarti berhenti',
      'Setelah listrik padam, mesin tidak menyala sendiri',
      'Setiap keluaran hanya ditulis di satu tempat'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu putaran si penjaga patuh',

  konsep: `
**Siklus pindai**: baca masukan → jalankan program → tulis keluaran → layani komunikasi. Biasanya 1–20 milidetik.

\`tanggapan terburuk ≈ saring masukan + 2 × waktu pindai + waktu keluaran\`

Dua kali, karena sinyalnya bisa datang tepat sesudah dibaca.

**Lima bahasa IEC 61131-3**

| Bahasa | Bentuk | Cocok untuk |
|---|---|---|
| Ladder (LD) | tangga | logika start–stop |
| Function Block (FBD) | kotak bersambung | pengaturan, PID |
| Structured Text (ST) | seperti Pascal | hitungan, perulangan |
| Sequential Function Chart (SFC) | langkah dan syarat | mesin berurutan |
| Instruction List (IL) | mirip assembly | sudah ditinggalkan |

**Pengunci**

\`motor = (mulai ATAU motor) DAN tidak_berhenti DAN tidak_beban_lebih\`

Setelah listrik padam, \`motor\` kembali mati, dan mesin **tidak** menyala sendiri saat listrik kembali. Itu sengaja.

**Timer**

- TON: menyala setelah masukannya benar selama T
- TOF: mati setelah masukannya salah selama T
- TP: pulsa sepanjang T

**Kontak NC untuk yang berbahaya**: tombol berhenti, pintu pengaman, dan suhu lebih. Kabel putus terbaca sama dengan "ditekan".

**Tombol darurat tidak boleh hanya lewat PLC biasa.** Ia memutus daya lewat relay pengaman atau PLC keselamatan bersertifikat. Program bisa macet. Kabel yang diputus tidak.

**Yang membuat PLC berbeda dari Arduino**: catu 24 V tahan derau, masukan terisolasi, watchdog, program bisa diganti sambil jalan, dan suku cadangnya masih dijual 15 tahun lagi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def pindai(baca, program, tulis, M):
    """M: ingatan yang bertahan antarputaran"""
    I = dict(baca())                 # satu foto dari semua masukan
    Q = {}
    program(I, Q, M)                 # hanya melihat foto, bukan dunia
    tulis(Q)                         # semua keluaran berubah serentak

def program(I, Q, M):
    M["jalan"] = (I["mulai"] or M.get("jalan", False)) and I["berhenti_nc"] and I["pintu_nc"]
    Q["motor"] = M["jalan"]
    Q["lampu_hijau"] = M["jalan"]
    Q["lampu_merah"] = not M["jalan"]`,
      penjelasan: `
\`dict(baca())\` membuat salinan. Selama program berjalan, \`I["mulai"]\` tidak bisa berubah walaupun tombolnya dilepas. Tanpa salinan ini, \`motor\` dan \`lampu_hijau\` bisa dihitung dari dua keadaan berbeda, dan keduanya bertentangan selama satu putaran.

\`berhenti_nc\` bernilai **benar** saat tombolnya **tidak** ditekan. Kelihatannya terbalik, dan memang sering membingungkan. Bacalah sebagai "rangkaian berhentinya masih utuh".

\`M\` adalah satu-satunya yang bertahan. Kalau PLC dinyalakan ulang, \`M\` kosong, \`jalan\` menjadi salah, dan seseorang harus menekan mulai lagi.
`
    }
  ],

  kode: {
    python: String.raw`# Pengunci, kabel putus, pulsa yang terlewat, kumparan ganda, urutan anak tangga, dan timer
import random
random.seed(101)
print("1) Mulai, berhenti, dan listrik padam")
M = {}
for n, mulai, nc in (("diam", 0, 1), ("mulai ditekan", 1, 1), ("mulai dilepas", 0, 1), ("berhenti ditekan", 0, 0), ("berhenti dilepas", 0, 1), ("mulai lagi", 1, 1), ("listrik padam lalu kembali", None, 1)):
    if mulai is None: M = {}; mulai = 0
    M["jalan"] = bool((mulai or M.get("jalan")) and nc); print(f"   {n:<27} motor {'JALAN' if M['jalan'] else 'mati'}")

print("\n2) Kabel tombol berhenti digigit tikus, lalu operator menekan berhenti")
for n, saat_putus in (("kontak NO (tersambung saat ditekan)", False), ("kontak NC (terputus saat ditekan)", True)):
    boleh = not saat_putus                                                      # yang dibaca program saat kabelnya putus
    print(f"   {n:<36} begitu kabel putus: motor {'tetap jalan, dan tombol berhentinya tidak berguna' if boleh else 'langsung berhenti, orang mencari sebabnya'}")

print("\n3) Sensor memberi pulsa pendek. Berapa yang terlihat?")
for p, s in ((5, 20), (5, 4), (25, 20), (1, 10)): print(f"   pulsa {p:>2} ms, pindai {s:>2} ms: {sum((s - random.uniform(0, s)) % s < p for _ in range(20000)) / 200:3.0f}% terhitung" + ("" if p >= s else " -> pakai masukan pencacah cepat"))

print("\n4) Dua anak tangga menulis ke keluaran yang sama")
for a, b in ((1, 0), (0, 1), (1, 1)): Q = {}; Q["katup"] = bool(a); Q["katup"] = bool(b); print(f"   tombol panel {a}, tombol jauh {b}: katup {'buka' if Q['katup'] else 'tutup'}" + ("   <- tombol panel diabaikan" if a and not b else "")); 
print(f"   digabung di satu anak tangga (panel ATAU jauh): katup {'buka' if (1 or 0) else 'tutup'}")

print("\n5) A menyalakan B, B menyalakan C. Berapa putaran sampai C menyala?")
for n, urut in (("ditulis A-B, B-C", ("B", "C")), ("ditulis B-C, A-B", ("C", "B"))):
    V = {"A": True, "B": False, "C": False}; k = 0
    while not V["C"]:
        k += 1
        for x in urut: V[x] = V["A"] if x == "B" else V["B"]
    print(f"   {n}: {k} putaran")

print("\n6) Timer TON 5 detik (pindai setiap 1 detik)"); t = 0; H = []
for m in (0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0): t = t + 1 if m else 0; H.append(f"{m}{'*' if t >= 5 else '-'}")
print("   masukan dan keluaran (*):", " ".join(H), " -> masukan yang putus sebentar mengulang hitungannya")`
  },

  output: `1) Mulai, berhenti, dan listrik padam
   diam                        motor mati
   mulai ditekan               motor JALAN
   mulai dilepas               motor JALAN
   berhenti ditekan            motor mati
   berhenti dilepas            motor mati
   mulai lagi                  motor JALAN
   listrik padam lalu kembali  motor mati

2) Kabel tombol berhenti digigit tikus, lalu operator menekan berhenti
   kontak NO (tersambung saat ditekan)  begitu kabel putus: motor tetap jalan, dan tombol berhentinya tidak berguna
   kontak NC (terputus saat ditekan)    begitu kabel putus: motor langsung berhenti, orang mencari sebabnya

3) Sensor memberi pulsa pendek. Berapa yang terlihat?
   pulsa  5 ms, pindai 20 ms:  25% terhitung -> pakai masukan pencacah cepat
   pulsa  5 ms, pindai  4 ms: 100% terhitung
   pulsa 25 ms, pindai 20 ms: 100% terhitung
   pulsa  1 ms, pindai 10 ms:  10% terhitung -> pakai masukan pencacah cepat

4) Dua anak tangga menulis ke keluaran yang sama
   tombol panel 1, tombol jauh 0: katup tutup   <- tombol panel diabaikan
   tombol panel 0, tombol jauh 1: katup buka
   tombol panel 1, tombol jauh 1: katup buka
   digabung di satu anak tangga (panel ATAU jauh): katup buka

5) A menyalakan B, B menyalakan C. Berapa putaran sampai C menyala?
   ditulis A-B, B-C: 1 putaran
   ditulis B-C, A-B: 2 putaran

6) Timer TON 5 detik (pindai setiap 1 detik)
   masukan dan keluaran (*): 0- 1- 1- 1- 0- 1- 1- 1- 1- 1* 1* 0-  -> masukan yang putus sebentar mengulang hitungannya`,

  proyek: [
    {
      nama: 'Dua tombol dalam satu langkah (game ular, proyek PBO)',
      isi: `Game ular dari mata kuliah PBO bergerak setiap **200 milidetik**. Ada bug yang pernah kucatat: kalau pemain menekan dua arah dengan cepat di antara dua langkah, ularnya bisa berbalik menabrak lehernya sendiri. Arah pertama ditimpa arah kedua sebelum sempat dipakai.

Itu masalah siklus pindai. Gamenya hanya "melihat" arah sekali per langkah, tetapi tombolnya bisa berubah kapan saja di antaranya. PLC menghindarinya dengan mengambil **satu foto** masukan di awal putaran, dan semua aturan memakai foto yang sama.

Perbaikannya di game: simpan arah baru di \`arahBerikutnya\`, bandingkan dengan arah **langkah terakhir yang sudah terjadi** (bukan dengan arah yang baru saja diubah), lalu pakai di awal langkah. Dua baris. Mesin seharga miliaran dan game tugas kuliah ternyata punya penyakit yang sama, dan obatnya juga sama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Tombol berhenti memakai kontak NO.', kenapa: 'Kabel putus membuatnya tidak berguna, dan tidak ada yang tahu.', benar: 'NC, sehingga kabel putus = berhenti.' },
    { salah: 'Menulis satu keluaran di dua tempat.', kenapa: 'Yang terakhir selalu menang.', benar: 'Gabungkan syaratnya di satu anak tangga.' },
    { salah: 'Menghitung botol cepat dengan masukan biasa.', kenapa: 'Sebagian pulsa jatuh di antara dua pembacaan.', benar: 'Pencacah cepat atau pindai yang lebih singkat.' },
    { salah: 'Mengandalkan program untuk tombol darurat.', kenapa: 'Program bisa macet atau diubah orang.', benar: 'Relay pengaman yang memutus daya.' }
  ],

  analogi: `Bayangkan **penjaga pintu kereta** dengan daftar periksa.

Ia tidak menebak dan tidak terburu-buru. Setiap kali: lihat semua pintu, lihat sinyal, lihat jam, baru beri tanda. Kalau satu pintu tidak terlihat jelas, jawabannya **tidak berangkat**.

Ia bukan orang yang paling pintar di stasiun. Ia orang yang paling bisa diandalkan.`,

  latihan: [
    'Waktu pindai 12 ms, saringan masukan 5 ms, keluaran 8 ms. Berapa tanggapan terburuknya?',
    'Tulis kalimat logika: pompa menyala kalau tandon rendah **dan** sumur tidak kering, atau tombol manual ditekan **dan** sumur tidak kering.',
    'Ban berjalan 0,5 m/s membawa kotak sepanjang 4 cm dengan celah 1 cm. Berapa waktu pindai paling lama supaya setiap celah terlihat?',
    'Tulis simulator kecil yang mengendalikan dua pompa bergantian: setiap kali tandon rendah, pompa yang lebih sedikit jam kerjanya yang menyala, dan yang lain menggantikan kalau pertama gagal dalam 5 detik.',
    'Mesin potong kertas dioperasikan satu orang. Rancang pengamannya supaya tangannya tidak mungkin berada di bawah pisau.'
  ],
  kunci: [
    {
      petunjuk: 'Saringan + 2 × pindai + keluaran.',
      jawab: '5 + 24 + 8 = **37 ms**'
    },
    {
      petunjuk: 'Keluarkan syarat yang sama dari kurungnya.',
      jawab: `\`pompa = (tandon_rendah ATAU manual) DAN sumur_ada_air\`

Menulis \`sumur_ada_air\` sekali saja berarti tidak ada jalan yang melupakannya.`
    },
    {
      petunjuk: 'Celah 1 cm lewat dalam 20 ms.',
      jawab: `0,01/0,5 = 0,02 detik

Pindainya harus **kurang dari 20 ms**. Pilih di bawah 10 ms supaya setiap celah terbaca minimal dua kali.`
    },
    {
      petunjuk: 'Simpan jam kerja setiap pompa, dan hitung berapa lama aliran belum muncul.',
      bahasa: 'python',
      kode: `class Dua:
    def __init__(s): s.jam = [0, 0]; s.rusak = [False, False]; s.aktif = None; s.tunggu = 0; s.log = []
    def pindai(s, t, rendah, penuh, aliran):
        if penuh: s.aktif = None
        if rendah and s.aktif is None:
            baik = [i for i in (0, 1) if not s.rusak[i]]
            if not baik: s.log.append((t, "ALARM: kedua pompa gagal")); return
            s.aktif = min(baik, key=lambda i: s.jam[i]); s.tunggu = 0; s.log.append((t, f"pompa {s.aktif + 1} mulai"))
        if s.aktif is None: return
        s.jam[s.aktif] += 1; s.tunggu = 0 if aliran else s.tunggu + 1
        if s.tunggu >= 5:
            s.log.append((t, f"pompa {s.aktif + 1} tidak mengalir, ditandai rusak")); s.rusak[s.aktif] = True; s.aktif = None
            if not all(s.rusak): s.aktif = s.rusak.index(False); s.tunggu = 0; s.log.append((t, f"pompa {s.aktif + 1} menggantikan"))
p, isi = Dua(), 50.0
for t in range(260):
    mati2 = t > 120                                    # pompa 2 rusak setelah detik 120
    aliran = p.aktif is not None and not (p.aktif == 1 and mati2)
    isi += 2.0 * aliran - 0.8; p.pindai(t, isi < 30, isi > 80, aliran)
for t, m in p.log: print(f"detik {t:>3}: {m}")
print("jam kerja (detik):", p.jam, "| pompa rusak:", [i + 1 for i in (0, 1) if p.rusak[i]])`,
      keluaran: `detik  25: pompa 1 mulai
detik 132: pompa 2 mulai
detik 136: pompa 2 tidak mengalir, ditandai rusak
detik 136: pompa 1 menggantikan
detik 245: pompa 1 mulai
jam kerja (detik): [102, 5] | pompa rusak: [2]`,
      catatan: 'Bergantian membuat keduanya aus merata, dan pompa cadangan yang rusak **ketahuan** saat masih ada yang lain. Pompa cadangan yang tidak pernah dinyalakan biasanya juga rusak saat dibutuhkan.'
    },
    {
      petunjuk: 'Jangan meminta orangnya berhati-hati. Buat tangannya sibuk di tempat lain.',
      jawab: `**Dua tombol, dua tangan**: jaraknya lebih dari 26 cm, di luar jangkauan pisau. Pisau hanya turun kalau keduanya ditekan dalam **selisih 0,5 detik** dan ditahan. Dilepas satu: pisau berhenti dan naik.

- Syarat 0,5 detik mencegah satu tombol diganjal dengan selotip
- Harus **dilepas keduanya** sebelum putaran berikutnya

**Tirai cahaya** di depan pisau. Terputus = berhenti. Jarak tirai ke pisau = kecepatan tangan (1,6–2 m/s) × waktu berhenti. Kalau mesinnya berhenti dalam 0,15 detik: sekitar 30 cm.

**Relay pengaman**, bukan PLC biasa, yang membaca keduanya dan memutus daya. Dua kontak yang saling memeriksa, sehingga satu yang menempel ketahuan.

**Mekanis**: ganjal otomatis di bawah pisau saat pintunya dibuka untuk membersihkan. Listrik dikunci dengan gembok pribadi teknisinya.

**Uji setiap pagi**: potong kertas, masukkan tongkat (bukan tangan) ke tirai, lepaskan satu tombol. Tiga uji, satu menit, ditandatangani.`
    }
  ]
});

TOPICS.push({
  id: 'pabrik-urut',
  judul: 'Mesin Berurutan: SFC, Batas Waktu & Pulih Setelah Berhenti',
  kategori: 'sis-pabrik',
  tag: ['SFC', 'Grafcet', 'urutan', 'silinder', 'batas waktu', 'homing', 'interlock', 'sumber daya bersama'],
  ringkas: 'Membuat mesin berjalan itu sehari. Membuatnya bisa dilanjutkan setelah tombol darurat ditekan, itu sebulan.',

  fungsi: `**Mengatur mesin yang bekerja selangkah demi selangkah, dan memulihkannya dari keadaan apa pun.**

Terpakai di:

- **Mesin bor, cetak, dan kemas**
- **Mesin cuci** dan pencuci piring
- **Lengan robot** yang mengambil dan menaruh
- **Proses pesanan** di aplikasi: alurnya sama`,

  feynman: {
    inti: `Resep kue ditulis berurutan: campur, tuang, panggang, dinginkan. Setiap langkah punya **tanda selesai**: "panggang sampai cokelat", bukan "panggang".

Mesin juga begitu. Jepit benda (sampai sensor berkata "terjepit"), turunkan bor (sampai "sudah di bawah"), naikkan bor, lepaskan. Satu langkah aktif, satu syarat ditunggu. Mudah.

Sekarang listriknya padam saat bornya **masih di dalam** benda. Setelah menyala, apa langkah pertamanya? Kalau program mulai dari awal, ia melepaskan jepitan dulu. Bornya patah.

Itulah pekerjaan sebenarnya. Urutan normal hanya satu cerita. Urutan pulih adalah pertanyaan untuk **setiap** langkah: "Kalau berhenti di sini, apa yang aman dilakukan?" Dan satu lagi: kalau tanda selesainya tidak pernah datang, berapa lama kamu menunggu sebelum berteriak?`,
    istilah: [
      { awam: 'langkah dan syarat pindah yang digambar', teknis: 'SFC (Grafcet)' },
      { awam: 'syarat untuk pindah ke langkah berikutnya', teknis: 'transisi' },
      { awam: 'menunggu terlalu lama lalu melapor', teknis: 'batas waktu (timeout)' },
      { awam: 'kembali ke posisi awal yang diketahui', teknis: 'homing' },
      { awam: 'larangan supaya dua gerakan tidak bertabrakan', teknis: 'interlock' }
    ],
    uji: [
      'Kenapa setiap langkah butuh batas waktu?',
      'Kenapa homing tidak boleh selalu memakai urutan yang sama?',
      'Bagaimana dua mesin bisa saling menunggu selamanya, padahal keduanya tidak rusak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar SFC sebuah mesin, menulis programnya, dan menguji berhenti darurat di setiap langkahnya.',
    alat: ['Kertas', 'Dua servo sebagai silinder', 'ESP32 atau simulator PLC', 'Stopwatch'],
    langkah: [
      { judul: 'Tulis geraknya', isi: 'A+ berarti A maju, A− berarti A mundur. Contoh: A+ B+ B− A−.' },
      { judul: 'Beri tanda selesai', isi: 'Sensor apa yang membuktikan langkahnya selesai?' },
      { judul: 'Ukur waktunya', isi: 'Batas waktu = 2–3 kali waktu normal.' },
      { judul: 'Isi tabel pulih', isi: 'Untuk setiap langkah: apa gerakan pertama yang aman?' },
      { judul: 'Tekan darurat di setiap langkah', isi: 'Lalu pulihkan. Semuanya, tanpa kecuali.' }
    ],
    cek: [
      'Setiap langkah punya sensor, bukan hanya jeda waktu',
      'Pesan macet menyebut langkah dan sensornya',
      'Mesin selalu bisa pulih tanpa obeng'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu langkah, satu syarat, satu batas',

  konsep: `
**SFC**: kotak = langkah, garis melintang = transisi. Hanya langkah yang aktif yang menggerakkan sesuatu.

- **Cabang pilihan** (garis tunggal): salah satu yang syaratnya benar
- **Cabang sejajar** (garis ganda): semuanya berjalan bersamaan, lalu saling menunggu

**Sensor atau jeda waktu?** "Tunggu 2 detik lalu anggap sudah turun" benar sampai udaranya kurang tekanan. Sensor memberi tahu yang **terjadi**. Jeda memberi tahu yang **diharapkan**.

**Empat cara mesin harus bisa berjalan**

| Cara | Gunanya |
|---|---|
| Otomatis | produksi |
| Satu langkah | mencari masalah |
| Manual | mengeluarkan benda macet |
| Homing | kembali ke awal |

Interlock berlaku di **semuanya**, termasuk manual. Banyak kecelakaan mesin terjadi di cara manual, karena pengamannya dilewati.

**Homing**: periksa sensor dulu. Kalau bor di bawah: naikkan bor, **baru** lepaskan jepitan. Urutannya ditentukan oleh yang bisa bertabrakan.

**Interlock**: \`boleh_turun = terjepit DAN tidak ada tangan\`. Ditulis di keluaran, bukan di langkah, sehingga berlaku walaupun program urutannya salah.

**Sumber daya bersama**: satu lengan robot melayani dua mesin. Mesin 1 memegang lengan dan menunggu meja. Mesin 2 memegang meja dan menunggu lengan. Macet total. Obatnya sama dengan di Sistem Operasi: ambil dengan **urutan yang sama**, atau ambil semuanya sekaligus.

**Waktu siklus**: jumlahkan jalur terpanjang. Dua gerakan yang tidak saling mengganggu dijalankan bersamaan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`LANGKAH = {
    1: dict(nama="jepit", keluar={"A": 1}, tanda="A_maju", batas=2.0, lanjut=2),
    2: dict(nama="bor turun", keluar={"A": 1, "B": 1}, tanda="B_bawah", batas=6.0, lanjut=3),
    3: dict(nama="bor naik", keluar={"A": 1, "B": 0}, tanda="B_atas", batas=3.0, lanjut=4),
    4: dict(nama="lepas", keluar={"A": 0}, tanda="A_mundur", batas=2.0, lanjut=1),
}
def pindai(S, sensor, dt):
    L = LANGKAH[S["k"]]; S["t"] += dt
    if sensor[L["tanda"]]: S["k"], S["t"] = L["lanjut"], 0.0
    elif S["t"] > L["batas"]: S["alarm"] = f"{L['nama']}: {L['tanda']} tidak datang dalam {L['batas']} detik"
    K = {"A": 0, "B": 0, **LANGKAH[S["k"]]["keluar"]}
    if not sensor["A_maju"]: K["B"] = 0                   # interlock: bor hanya boleh turun saat terjepit
    return K`,
      penjelasan: `
Seluruh perilaku mesin ada di **tabel**, bukan di \`if\` yang bersarang. Menambah langkah berarti menambah baris. Teknisi bisa membaca tabelnya tanpa mengerti Python.

Pesan alarmnya disusun dari tabel yang sama. "bor turun: B_bawah tidak datang dalam 6 detik" memberi tahu teknisi ke mana ia harus berjalan. "Error 17" tidak.

Interlock berada **di luar** tabel, setelah langkahnya dihitung. Siapa pun yang salah mengisi tabel tidak bisa membuat bornya turun ke benda yang lepas. Dua lapis yang ditulis terpisah, supaya satu kesalahan tidak menembus keduanya.
`
    }
  ],

  kode: {
    python: String.raw`# Satu siklus, sensor yang rusak, pulih dari setiap langkah, dua mesin yang saling menunggu, dan gerak bersamaan
import random
random.seed(111)
class Mesin:
    def __init__(s, rusak=None): s.a = s.b = 0.0; s.rusak = rusak; s.patah = False
    def gerak(s, A, B, dt=.1):
        s.a = min(1, max(0, s.a + (dt / .6 if A else -dt / .6))); s.b = min(1, max(0, s.b + (dt / 2.5 if B else -dt / .8)))
        if s.b > .3 and s.a < .9: s.patah = True                          # bor di dalam benda yang tidak terjepit
    def sensor(s): x = {"A_maju": s.a > .97, "A_mundur": s.a < .03, "B_bawah": s.b > .97, "B_atas": s.b < .03}; x.update({s.rusak: False} if s.rusak else {}); return x
L = {1: ("jepit", 1, 0, "A_maju", 2), 2: ("bor turun", 1, 1, "B_bawah", 6), 3: ("bor naik", 1, 0, "B_atas", 3), 4: ("lepas", 0, 0, "A_mundur", 2)}
def jalan(m, batas=True, sampai=30.0, k=1, henti=None):
    t = mulai = 0.0; log = []
    while t < sampai:
        n, A, B, tanda, maks = L[k]; m.gerak(A, B); t += .1
        if henti and k == henti[0] and t - mulai >= henti[1]: return k, log, t
        if m.sensor()[tanda]:
            log.append((n, round(t - mulai, 1))); mulai = t; k += 1
            if k == 5: return 5, log, t
        elif batas and t - mulai > maks: return f"ALARM {n}: {tanda} tidak datang dalam {maks} detik", log, t
    return f"masih menunggu di langkah '{L[k][0]}' setelah {sampai:.0f} detik, tanpa pesan", log, t
k, log, t = jalan(Mesin()); print("1) Satu siklus:", ", ".join(f"{n} {d} dtk" for n, d in log), f"= {t:.1f} detik")
print("\n2) Sensor bawah rusak")
for n, b in (("tanpa batas waktu", False), ("dengan batas waktu", True)): print(f"   {n:<19} {jalan(Mesin('B_bawah'), b)[0]}")

def pulih(m, cara):
    if cara == "mulai dari langkah 1 (semua keluaran mati dulu)":
        for _ in range(8): m.gerak(0, 0)
    else:
        while not m.sensor()["B_atas"]: m.gerak(1, 0)
        while not m.sensor()["A_mundur"]: m.gerak(0, 0)
    return m
print("\n3) Tombol darurat ditekan di tengah setiap langkah, lalu dipulihkan")
for c in ("mulai dari langkah 1 (semua keluaran mati dulu)", "lihat sensor: naikkan bor, baru lepaskan"):
    H = []
    for k, tunda in ((1, .3), (2, 1.5), (3, .2), (4, .3)): m = Mesin(); jalan(m, henti=(k, tunda)); pulih(m, c); H.append(f"{L[k][0]}: {'BOR PATAH' if m.patah else 'aman'}")
    print(f"   {c}\n      " + ", ".join(H))

def dua(urutan_sama, siklus=4000):
    pegang = {"lengan": None, "meja": None}; P = [("lengan", "meja"), ("lengan", "meja") if urutan_sama else ("meja", "lengan")]; tahap = [0, 0]; sisa = [1, 15]; jadi = 0
    for t in range(siklus):
        for i in random.sample((0, 1), 2):
            if sisa[i] > 0:
                sisa[i] -= 1
                if sisa[i] == 0 and tahap[i] == 2: pegang[P[i][0]] = pegang[P[i][1]] = None; tahap[i] = 0; jadi += 1; sisa[i] = random.randint(10, 60)
            elif tahap[i] < 2 and pegang[P[i][tahap[i]]] is None: pegang[P[i][tahap[i]]] = i; tahap[i] += 1; sisa[i] = 1 if tahap[i] < 2 else 5
        if tahap == [1, 1] and sisa == [0, 0]: return jadi, t                     # masing-masing memegang satu, menunggu yang lain
    return jadi, None
print("\n4) Dua mesin berbagi satu lengan dan satu meja")
for n, u in (("mesin 2 mengambil meja dulu", False), ("keduanya mengambil lengan dulu", True)): j, m = dua(u); print(f"   {n:<32} {j} benda jadi, " + (f"macet total di detik {m}" if m else "tidak pernah macet dalam 4.000 detik"))
G = {"ambil benda": 1.2, "buang hasil lama": 1.5, "jepit": .6, "bor": 3.4, "lepas": .6}; print(f"\n5) Semua berurutan {sum(G.values()):.1f} detik; membuang hasil lama sambil mengambil benda baru {sum(G.values()) - 1.2:.1f} detik = {3600 / (sum(G.values()) - 1.2) - 3600 / sum(G.values()):.0f} benda lebih banyak per jam")`
  },

  output: `1) Satu siklus: jepit 0.6 dtk, bor turun 2.5 dtk, bor naik 0.8 dtk, lepas 0.6 dtk = 4.5 detik

2) Sensor bawah rusak
   tanpa batas waktu   masih menunggu di langkah 'bor turun' setelah 30 detik, tanpa pesan
   dengan batas waktu  ALARM bor turun: B_bawah tidak datang dalam 6 detik

3) Tombol darurat ditekan di tengah setiap langkah, lalu dipulihkan
   mulai dari langkah 1 (semua keluaran mati dulu)
      jepit: aman, bor turun: BOR PATAH, bor naik: BOR PATAH, lepas: aman
   lihat sensor: naikkan bor, baru lepaskan
      jepit: aman, bor turun: aman, bor naik: aman, lepas: aman

4) Dua mesin berbagi satu lengan dan satu meja
   mesin 2 mengambil meja dulu      8 benda jadi, macet total di detik 205
   keduanya mengambil lengan dulu   181 benda jadi, tidak pernah macet dalam 4.000 detik

5) Semua berurutan 7.3 detik; membuang hasil lama sambil mengambil benda baru 6.1 detik = 97 benda lebih banyak per jam`,

  proyek: [
    {
      nama: 'Lampu merah yang tidak boleh hijau bersamaan (tugas Logika Fuzzy)',
      isi: `Tugas lampu lalu lintas fuzzy menghitung **berapa lama** hijaunya: 0–70 kendaraan menjadi 10–70 detik. Yang tidak kubahas di sana adalah kerangka di sekelilingnya: hijau, kuning, merah, lalu giliran jalan berikutnya. Itu SFC, dengan fuzzy hanya mengisi satu angka, yaitu batas waktu langkah "hijau".

Dan ada satu interlock yang tidak boleh diserahkan pada fuzzy: dua jalan yang bersilangan **tidak pernah** hijau bersamaan. Kalau perhitungannya rusak dan menghasilkan 700 detik, orang hanya kesal. Kalau interlock-nya rusak, orang bertabrakan.

Karena itu lampu lalu lintas sungguhan memasang pemeriksa terpisah (*conflict monitor*) yang membaca **tegangan lampunya**, bukan programnya. Begitu dua hijau menyala, semuanya diubah menjadi kuning berkedip. Bagian yang pintar boleh salah, karena bagian yang bodoh menjaganya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengganti sensor dengan "tunggu 2 detik".', kenapa: 'Benda macet dan mesin berjalan terus.', benar: 'Sensor, dengan batas waktu sebagai pengaman.' },
    { salah: 'Homing dengan satu urutan untuk semua keadaan.', kenapa: 'Bor patah kalau berhentinya saat bor di bawah.', benar: 'Baca sensor, lalu tentukan gerakan pertamanya.' },
    { salah: 'Interlock hanya di cara otomatis.', kenapa: 'Kecelakaan terjadi saat manual.', benar: 'Pasang di keluaran, berlaku untuk semua cara.' },
    { salah: 'Alarm berbunyi "mesin berhenti".', kenapa: 'Teknisi mencari ke mana-mana.', benar: 'Sebutkan langkah dan sensor yang ditunggu.' }
  ],

  analogi: `Bayangkan **memindahkan lemari menuruni tangga** berdua.

"Angkat, miringkan, turun, belok, taruh." Urutannya jelas. Lalu telepon berdering di tengah tangga.

Kalian tidak bisa "mulai dari awal". Kalian juga tidak bisa melepaskannya. Setiap titik di tangga punya cara berhenti sendiri. Orang yang berpengalaman sudah tahu di anak tangga mana ia boleh beristirahat sebelum mengangkatnya.`,

  latihan: [
    'Tulis arti urutan A+ B+ C+ C− B− A− untuk mesin jepit–geser–stempel.',
    'Langkah "jepit" biasanya 0,6 detik, paling lama 0,9 detik saat dingin. Berapa batas waktunya, dan apa akibatnya kalau 0,7 atau 60 detik?',
    'Tiga gerakan 2, 3, dan 4 detik. Yang 2 dan 3 bisa bersamaan, yang 4 menunggu keduanya. Berapa waktu siklusnya, dan gerakan mana yang percuma dipercepat?',
    'Tulis program yang memeriksa sebuah tabel SFC: langkah yang tidak bisa dicapai, langkah tanpa jalan keluar, dan langkah tanpa batas waktu.',
    'Aplikasi pesanan makanan punya keadaan: dibuat, dibayar, dimasak, diantar, selesai. Terapkan pelajaran mesin ini: batas waktu, pulih, dan interlock.'
  ],
  kunci: [
    {
      petunjuk: 'Plus berarti maju, minus berarti mundur.',
      jawab: `Jepit → geser ke bawah stempel → stempel turun → stempel naik → geser kembali → lepaskan

Urutannya simetris: yang terakhir masuk, pertama keluar. Itu pertanda aman.`
    },
    {
      petunjuk: 'Harus di atas yang terlama, tetapi cukup dekat untuk segera melapor.',
      jawab: `**1,5–2 detik**

0,7: alarm palsu setiap pagi yang dingin, lalu orang menaikkannya sembarangan. 60: mesin macet semenit tanpa ada yang tahu.`
    },
    {
      petunjuk: 'Jalur terpanjang: yang 3, lalu 4.',
      jawab: `3 + 4 = **7 detik**

Yang **2 detik** percuma dipercepat. Ia sudah menunggu yang 3 detik.`
    },
    {
      petunjuk: 'Telusuri dari langkah awal, seperti menelusuri graf.',
      bahasa: 'python',
      kode: `def periksa(T, awal=1):
    lihat, antre = {awal}, [awal]
    while antre:
        for n in T[antre.pop()].get("lanjut", []):
            if n in T and n not in lihat: lihat.add(n); antre.append(n)
    M = []
    for k, v in T.items():
        if k not in lihat: M.append(f"langkah {k} ({v['nama']}) tidak pernah tercapai")
        if not v.get("lanjut"): M.append(f"langkah {k} ({v['nama']}) tidak punya jalan keluar")
        for n in v.get("lanjut", []):
            if n not in T: M.append(f"langkah {k} menuju {n} yang tidak ada")
        if "batas" not in v: M.append(f"langkah {k} ({v['nama']}) bisa menunggu selamanya")
        if not v.get("tanda"): M.append(f"langkah {k} ({v['nama']}) tidak punya sensor bukti")
    return M
T = {1: dict(nama="ambil", tanda="S1", batas=3, lanjut=[2]), 2: dict(nama="jepit", tanda="S2", batas=2, lanjut=[3, 6]), 3: dict(nama="bor", tanda="S3", lanjut=[4]),
     4: dict(nama="lepas", tanda=None, batas=2, lanjut=[1]), 5: dict(nama="bersihkan", tanda="S5", batas=9, lanjut=[1]), 6: dict(nama="tolak", tanda="S6", batas=2, lanjut=[])}
for m in periksa(T): print("-", m)
print("setelah diperbaiki:", periksa({1: dict(nama="ambil", tanda="S1", batas=3, lanjut=[2]), 2: dict(nama="lepas", tanda="S2", batas=2, lanjut=[1])}) or "tidak ada masalah")`,
      keluaran: `- langkah 3 (bor) bisa menunggu selamanya
- langkah 4 (lepas) tidak punya sensor bukti
- langkah 5 (bersihkan) tidak pernah tercapai
- langkah 6 (tolak) tidak punya jalan keluar
setelah diperbaiki: tidak ada masalah`,
      catatan: 'Pemeriksaan ini berjalan **sebelum** mesinnya ada. Menemukan langkah tanpa jalan keluar di laptop jauh lebih murah daripada di lantai pabrik.'
    },
    {
      petunjuk: 'Setiap keadaan menjawab: apa tandanya, berapa lama, dan bagaimana kalau berhenti di sini?',
      jawab: `| Keadaan | Tanda pindah | Batas | Kalau terlewat |
|---|---|---|---|
| dibuat | bayar diterima dari bank | 15 menit | batalkan, kembalikan stok |
| dibayar | dapur menekan "terima" | 3 menit | bunyikan lagi, lalu telepon |
| dimasak | dapur menekan "siap" | 2 × perkiraan | beri tahu pembeli, tawarkan batal |
| diantar | kode dari pembeli | 90 menit | hubungi pengantar |

**Pulih**: pembayaran bisa berhasil padahal aplikasinya mati. Saat menyala lagi, jangan mulai dari awal (menagih dua kali). **Tanyakan ke bank dulu**, seperti membaca sensor sebelum homing.

**Interlock**, di basis data dan bukan hanya di layar: \`diantar\` tidak mungkin tanpa \`dibayar\`. Pengembalian uang tidak mungkin lebih besar daripada yang dibayar. Aturannya berlaku juga untuk tombol admin, yaitu "cara manual" mereka.

**Sensor, bukan jeda**: "sudah 30 menit, anggap sampai" sama dengan mengganti sensor dengan stopwatch.`
    }
  ]
});

TOPICS.push({
  id: 'pabrik-scada',
  judul: 'SCADA: Layar Operator, Alarm & Riwayat Data',
  kategori: 'sis-pabrik',
  tag: ['SCADA', 'HMI', 'ISA-95', 'historian', 'deadband', 'alarm berkedip', 'histeresis', 'banjir alarm', 'zona jaringan'],
  ringkas: 'Layar yang bagus hampir seluruhnya abu-abu. Kalau semuanya berwarna, tidak ada yang mencolok saat ada masalah.',

  fungsi: `**Mengumpulkan data dari puluhan mesin ke satu ruangan, dan membuat orang di sana melihat masalahnya lebih cepat.**

Terpakai di:

- **Pembangkit listrik** dan gardu
- **Air bersih** dan gas
- **Pabrik** dan gudang
- **Pusat data** dan gedung`,

  feynman: {
    inti: `Sopir bus tidak menatap mesinnya. Ia melihat beberapa jarum, dan jalanan. Kalau semua baik, dasbornya **membosankan**. Lalu satu lampu merah menyala, dan matanya langsung ke sana.

Banyak ruang kendali dibuat kebalikannya: pipa berwarna-warni, pompa berputar animasi, angka di mana-mana. Indah saat dipamerkan. Saat ada masalah, 40 lampu berkedip bersamaan, dan operatornya membeku.

Pekerjaan SCADA ada tiga. **Mengumpulkan**: menanyai setiap mesin bergiliran. **Menyimpan**: tidak perlu mencatat "25,0" sebanyak 86.400 kali kalau suhunya tidak berubah seharian. **Memberi tahu**: hanya yang butuh tindakan.

Dan satu aturan yang sering dilupakan: kalau kabelnya putus, layar tidak boleh menampilkan angka terakhir seolah-olah masih baru.`,
    istilah: [
      { awam: 'sistem pengawasan jarak jauh', teknis: 'SCADA' },
      { awam: 'layar untuk operator', teknis: 'HMI' },
      { awam: 'gudang data dari waktu ke waktu', teknis: 'historian' },
      { awam: 'tidak dicatat kalau perubahannya kecil', teknis: 'deadband' },
      { awam: 'puluhan alarm dari satu sebab', teknis: 'banjir alarm' }
    ],
    uji: [
      'Kenapa layar operator yang baik sebagian besar abu-abu?',
      'Kenapa data yang berhenti datang lebih berbahaya daripada data yang salah?',
      'Kenapa jaringan pabrik dipisahkan dari jaringan kantor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat layar pemantau kecil dengan data yang jujur, riwayat yang hemat, dan alarm yang tidak berkedip.',
    alat: ['ESP32 atau simulator', 'Basis data deret waktu atau SQLite', 'Node-RED atau halaman web', 'Kertas untuk sketsa'],
    langkah: [
      { judul: 'Tanya operatornya', isi: 'Apa lima angka yang dilihat pertama kali saat datang?' },
      { judul: 'Gambar abu-abu dulu', isi: 'Warna hanya untuk yang tidak normal.' },
      { judul: 'Pasang jam di setiap data', isi: 'Pudar kalau lebih tua dari tiga kali jeda bacanya.' },
      { judul: 'Pasang deadband', isi: 'Bandingkan riwayatnya dengan data penuh.' },
      { judul: 'Cabut satu alat', isi: 'Apa yang terlihat di layar?' }
    ],
    cek: [
      'Setiap alarm punya tindakan',
      'Data tua terlihat tua',
      'Layar bisa dibaca orang buta warna'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: angka yang tahu umurnya sendiri',

  konsep: `
**Tingkat otomasi (ISA-95)**

| Tingkat | Isi | Waktu |
|---|---|---|
| 0 | sensor, motor | milidetik |
| 1 | PLC | milidetik |
| 2 | SCADA, HMI | detik |
| 3 | MES: jadwal, resep, mutu | menit–jam |
| 4 | ERP: pesanan, keuangan | hari |

Makin ke atas makin lambat dan makin banyak rangkuman. Mesin harus tetap berjalan kalau tingkat di atasnya mati.

**Waktu menyapu**: \`jumlah alat × permintaan per alat × waktu satu tanya-jawab\`. Alat yang mati menambah waktu tunggu penuh, jadi alat yang tidak menjawab ditanya **lebih jarang**.

**Menyimpan dengan hemat**

- *Deadband*: catat hanya kalau berubah lebih dari δ
- *Swinging door*: catat titik yang membuat garis lurusnya tidak lagi cocok. Lebih hemat untuk sinyal yang naik turun perlahan, tetapi melesetnya bisa sedikit melebihi δ, jadi ukur hasilnya
- Selalu catat satu titik setiap beberapa menit walaupun tidak berubah, sebagai tanda masih hidup

**Alarm (ISA-18.2)**

- Sasaran: di bawah sekitar 6 per jam untuk satu operator. Di atas 10 dalam 10 menit disebut banjir
- *Berkedip*: nilai naik turun di sekitar batas. Obatnya histeresis (menyala di 80, padam di 77) atau tunda
- *Menekan akibat*: kalau listrik padam, 40 alarm "pompa berhenti" digabung menjadi satu

**Layar (ISA-101)**: latar abu-abu, warna hanya untuk keadaan janggal, angka disertai rentang normalnya, dan bentuk berbeda selain warna. Empat tingkat layar: seluruh pabrik → satu unit → satu alat → rincian.

**Keamanan**: jaringan dibagi zona (model Purdue). Kantor tidak pernah bicara langsung ke PLC; ada zona perantara. Data mengalir keluar, perintah tidak mengalir masuk. Kebanyakan protokol lapangan tidak punya kata sandi. Bingkai Modbus dan OPC UA ada di Komunikasi Data.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import time

class Tag:
    def __init__(s, nama, jeda, rendah, tinggi, pita=0.0):
        s.nama, s.jeda, s.rendah, s.tinggi, s.pita = nama, jeda, rendah, tinggi, pita
        s.nilai = s.waktu = None; s.alarm = False
    def terima(s, v, t=None):
        s.nilai, s.waktu = v, t or time.time()
        if not s.alarm and v > s.tinggi: s.alarm = True
        elif s.alarm and v < s.tinggi - s.pita: s.alarm = False      # histeresis
    def tampil(s, kini=None):
        umur = (kini or time.time()) - (s.waktu or 0)
        if s.waktu is None: return "?", "belum ada data"
        if umur > 3 * s.jeda: return f"{s.nilai} (?)", f"data {umur:.0f} detik lalu"
        return f"{s.nilai}", "TINGGI" if s.alarm else ""`,
      penjelasan: `
\`waktu\` disimpan bersama \`nilai\`, selalu. Keduanya satu benda. Memisahkannya adalah cara termudah untuk menampilkan angka kemarin.

Aturan \`3 * jeda\` memberi kelonggaran untuk satu atau dua pesan yang hilang. Sesudah itu, layarnya mengaku tidak tahu. Operator yang tahu bahwa ia tidak tahu akan menelepon orang di lapangan. Operator yang melihat "62%" akan minum kopi.

Alarmnya menyala di \`tinggi\`, tetapi baru padam di \`tinggi - pita\`. Dengan \`pita=0\`, sinyal yang berderau di sekitar batas bisa membunyikannya ratusan kali.
`
    }
  ],

  kode: {
    python: String.raw`# Menyimpan dengan hemat, menyapu alat, alarm berkedip, banjir alarm, dan angka yang membeku
import math, random
random.seed(121)
hari = [60 + 8 * math.sin(k / 14000) + (6 * (1 - math.exp(-(k - 40000) / 900)) if k > 40000 else 0) + random.gauss(0, .06) for k in range(86400)]
def pita(d, b):
    S = [(0, d[0])]
    for k, v in enumerate(d):
        if abs(v - S[-1][1]) > b: S.append((k, v))
    return S, lambda a, z, k: a[1]
def ayun(d, b):
    S = [(0, d[0])]; hi, lo = math.inf, -math.inf; lalu = (0, d[0])
    for k in range(1, len(d)):
        t0, v0 = S[-1]; v = d[k]; hi, lo = min(hi, (v + b - v0) / (k - t0)), max(lo, (v - b - v0) / (k - t0))
        if lo > hi: S.append(lalu); t0, v0 = lalu; hi, lo = (v + b - v0) / (k - t0), (v - b - v0) / (k - t0)
        lalu = (k, v)
    return S + [lalu], lambda a, z, k: a[1] + (z[1] - a[1]) * (k - a[0]) / max(1, z[0] - a[0])
def galat(d, S, f):
    g, i = 0, 0; S = S + [(len(d), S[-1][1])]
    for k in range(0, len(d), 7):
        while S[i + 1][0] <= k: i += 1
        g = max(g, abs(d[k] - f(S[i], S[i + 1], k)))
    return g
print("1) Suhu sehari, dibaca setiap detik (86.400 angka)")
for n, f, b in (("deadband 0,5", pita, .5), ("deadband 1", pita, 1), ("swinging door 0,5", ayun, .5), ("swinging door 1", ayun, 1)): S, cara = f(hari, b); print(f"   {n:<18} disimpan {len(S):>4} titik ({86400 / len(S):6.0f} kali lebih sedikit), paling meleset {galat(hari, S, cara):.2f} derajat")

print("\n2) Empat puluh alat, 2 permintaan masing-masing, 30 ms sekali tanya, menunggu 1 detik kalau tidak dijawab")
for m, jarang in ((0, False), (4, False), (4, True)): t = (40 - m) * 2 * .03 + m * 2 * 1.0 * (.1 if jarang else 1); print(f"   {m} alat mati{', ditanya 10 kali lebih jarang' if jarang else '':<30} satu sapuan {t:4.1f} detik")

lvl = [79 + 3 * math.sin(k / 500) + random.gauss(0, .5) for k in range(7200)]
def bunyi(batas=80, pit=0.0, tunda=0):
    a, n, k = False, 0, 0
    for v in lvl:
        k = k + 1 if v > batas else 0
        if not a and k > tunda: a = True; n += 1
        elif a and v < batas - pit: a = False
    return n
print("\n3) Ketinggian tangki naik turun di sekitar batas 80% selama dua jam"); print(f"   tanpa pengaman {bunyi()} alarm, histeresis 2% {bunyi(pit=2)} alarm, tunda 10 detik {bunyi(tunda=10)} alarm, keduanya {bunyi(pit=2, tunda=10)} alarm")

INDUK = {"panel 3": None, **{f"pompa {i}": "panel 3" for i in range(1, 9)}, **{f"aliran {i}": f"pompa {i}" for i in range(1, 9)}, **{f"tekanan {i}": f"aliran {i}" for i in range(1, 9)}, "suhu oven": None}
mati = [a for a in INDUK if a != "suhu oven"] + ["suhu oven"]; akar = [a for a in mati if INDUK[a] not in mati]; print(f"\n4) Panel 3 padam, dan kebetulan oven kepanasan: {len(mati)} alarm berbunyi. Setelah akibatnya digabung: {akar}")

print("\n5) Kabel tangki putus saat isinya 62% dan terus naik 1,5% per menit")
for m in (0, 5, 15, 26): print(f"   menit {m:>2}: sebenarnya {min(100, 62 + 1.5 * m):5.1f}%{' MELUAP' if 62 + 1.5 * m >= 100 else ''} | layar lama '62,0%' | layar jujur '{'62,0%' if m == 0 else f'62,0% (?) data {m} menit lalu'}'")`
  },

  output: `1) Suhu sehari, dibaca setiap detik (86.400 angka)
   deadband 0,5       disimpan   64 titik (  1350 kali lebih sedikit), paling meleset 0.50 derajat
   deadband 1         disimpan   34 titik (  2541 kali lebih sedikit), paling meleset 1.00 derajat
   swinging door 0,5  disimpan   11 titik (  7855 kali lebih sedikit), paling meleset 0.92 derajat
   swinging door 1    disimpan    8 titik ( 10800 kali lebih sedikit), paling meleset 1.66 derajat

2) Empat puluh alat, 2 permintaan masing-masing, 30 ms sekali tanya, menunggu 1 detik kalau tidak dijawab
   0 alat mati                               satu sapuan  2.4 detik
   4 alat mati                               satu sapuan 10.2 detik
   4 alat mati, ditanya 10 kali lebih jarang satu sapuan  3.0 detik

3) Ketinggian tangki naik turun di sekitar batas 80% selama dua jam
   tanpa pengaman 256 alarm, histeresis 2% 7 alarm, tunda 10 detik 22 alarm, keduanya 3 alarm

4) Panel 3 padam, dan kebetulan oven kepanasan: 26 alarm berbunyi. Setelah akibatnya digabung: ['panel 3', 'suhu oven']

5) Kabel tangki putus saat isinya 62% dan terus naik 1,5% per menit
   menit  0: sebenarnya  62.0% | layar lama '62,0%' | layar jujur '62,0%'
   menit  5: sebenarnya  69.5% | layar lama '62,0%' | layar jujur '62,0% (?) data 5 menit lalu'
   menit 15: sebenarnya  84.5% | layar lama '62,0%' | layar jujur '62,0% (?) data 15 menit lalu'
   menit 26: sebenarnya 100.0% MELUAP | layar lama '62,0%' | layar jujur '62,0% (?) data 26 menit lalu'`,

  proyek: [
    {
      nama: 'Dari kartu untuk warga ke layar untuk operator (proyek IMK kelompok)',
      isi: `Di mata kuliah IMK, kelompokku merancang ulang sebuah dasbor layanan publik untuk orang awam: kartu, ringkasan grafik, huruf bertingkat, dan tombol minimal 44 × 44 piksel. Pertanyaan rancangannya: "bagaimana orang yang **baru pertama kali** datang bisa mengerti?"

Layar operator menjawab pertanyaan yang berbeda. Pemakainya sama setiap hari selama bertahun-tahun, delapan jam sekali duduk. Ia tidak butuh penjelasan. Ia butuh melihat **satu hal yang berubah** di antara dua ratus angka.

Jadi beberapa keputusan berbalik. Warna merek yang menyenangkan di dasbor warga menjadi gangguan di sini. Ruang kosong yang lega membuat operator harus berpindah halaman. Yang tetap sama justru yang paling mendasar: kontras yang cukup, informasi yang tidak hanya bergantung pada warna, dan sasaran sentuh yang besar, karena operator di lapangan memakai sarung tangan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Pipa dan tangki berwarna-warni dengan animasi.', kenapa: 'Tidak ada yang mencolok saat ada masalah.', benar: 'Abu-abu, warna untuk yang janggal.' },
    { salah: 'Menampilkan nilai terakhir saat sambungan putus.', kenapa: 'Operator mengira semuanya tenang.', benar: 'Tandai umurnya, dan pudar.' },
    { salah: 'Alarm untuk setiap batas yang bisa dibuat.', kenapa: 'Ratusan per hari, semuanya diabaikan.', benar: 'Hanya yang punya tindakan dan tenggat.' },
    { salah: 'Menyambungkan PLC ke internet supaya bisa dilihat dari rumah.', kenapa: 'Siapa pun bisa menulis ke registernya.', benar: 'VPN ke zona perantara, hanya baca.' }
  ],

  analogi: `Bayangkan **perpustakaan yang tenang**.

Satu orang berbisik, dan semua orang mendengarnya. Di pasar, orang harus berteriak, lalu yang lain berteriak lebih keras.

Layar operator yang baik adalah perpustakaan. Kesunyian itu yang membuat satu bisikan terdengar.`,

  latihan: [
    '25 alat, 3 permintaan per alat, 40 ms per permintaan. Berapa lama satu sapuan? Berapa kalau 2 alat mati dengan waktu tunggu 2 detik per permintaan?',
    'Suhu dicatat setiap detik, 8 bita per titik, 500 titik ukur. Berapa per tahun? Berapa kalau deadband membuang 99%?',
    'Alarm tekanan disetel pada 6,0 bar, dan tekanannya berderau ±0,1. Usulkan batas menyala, batas padam, dan tundanya.',
    'Tulis penganalisis catatan alarm: sepuluh besar, yang berkedip, dan yang selalu muncul berurutan (kemungkinan sebab–akibat).',
    'Rancang layar utama untuk instalasi air bersih kecil: 1 sungai, 2 pompa, 1 bak saring, 1 tandon, dijaga satu orang di malam hari.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan semuanya. Alat mati memakai waktu tunggu, bukan waktu jawab.',
      jawab: `25 × 3 × 0,04 = **3 detik**

23 × 0,12 + 2 × 3 × 2 = 2,76 + 12 = **14,8 detik**`
    },
    {
      petunjuk: 'Detik setahun 31,5 juta.',
      jawab: `500 × 8 × 31,5 juta = **126 GB**

1% = **1,3 GB**, ditambah waktu setiap titiknya, karena jaraknya tidak lagi tetap.`
    },
    {
      petunjuk: 'Pita lebih lebar daripada deraunya.',
      jawab: `Menyala di **6,0**, padam di **5,7** (lebih lebar daripada 0,2 deraunya), tunda **3–5 detik**

Kalau 6,0 bar berbahaya dalam hitungan detik, tundanya nol, dan pengamannya katup mekanis, bukan alarm.`
    },
    {
      petunjuk: 'Hitung per nama, hitung jarak antarkemunculan, dan hitung pasangan dalam jendela pendek.',
      bahasa: 'python',
      kode: `import random
from collections import Counter, defaultdict
random.seed(6)
C = []
for _ in range(25):                                       # aliran rendah hampir selalu diikuti suhu tinggi
    t = random.uniform(0, 86400); C.append((t, "aliran rendah"));
    if random.random() < .9: C.append((t + random.uniform(20, 60), "suhu tinggi"))
t = 30000
for _ in range(140): t += random.expovariate(1 / 9); C.append((t, "level bak"))      # berkedip
C += [(random.uniform(0, 86400), n) for n in ("pintu terbuka", "baterai lemah", "tekanan naik") for _ in range(random.randint(2, 8))]
C.sort(); jml = Counter(n for _, n in C); print("terbanyak:", ", ".join(f"{n} {k} ({k / len(C):.0%})" for n, k in jml.most_common(4)))
W = defaultdict(list); [W[n].append(t) for t, n in C]
for n, T in W.items():
    dekat = sum(b - a < 60 for a, b in zip(T, T[1:]))
    if dekat > 10: print(f"berkedip: {n}, {dekat} kali berulang dalam semenit -> histeresis atau tunda")
P = Counter()
for a in W:
    for b in W:
        if a != b and jml[a] >= 8: P[a, b] = sum(any(0 < u - t < 90 for u in W[b]) for t in W[a]) / jml[a]
for (a, b), p in P.most_common(1): print(f"berurutan: '{b}' menyusul '{a}' dalam 90 detik pada {p:.0%} kejadian -> tampilkan '{a}' saja")`,
      keluaran: `terbanyak: level bak 140 (69%), aliran rendah 25 (12%), suhu tinggi 24 (12%), tekanan naik 7 (3%)
berkedip: level bak, 139 kali berulang dalam semenit -> histeresis atau tunda
berurutan: 'suhu tinggi' menyusul 'aliran rendah' dalam 90 detik pada 96% kejadian -> tampilkan 'aliran rendah' saja`,
      catatan: 'Satu alarm yang berkedip menyumbang sebagian besar catatannya. Itu pola umum: memperbaiki 5–10 alarm terburuk sering memotong separuh jumlahnya.'
    },
    {
      petunjuk: 'Penjaganya mengantuk dan sendirian. Layarnya harus menjawab "apakah aku perlu bangun?" dari jarak tiga meter.',
      jawab: `**Satu baris paling atas, setinggi seperempat layar**: "SEMUA NORMAL" abu-abu, atau satu kalimat: "Tandon turun, habis dalam 2 jam 10 menit".

**Di bawahnya, empat kotak dari kiri ke kanan mengikuti arah air**

| Kotak | Isi |
|---|---|
| Sungai | tinggi, kekeruhan |
| Pompa 1 dan 2 | jalan atau mati, jam kerja, arus |
| Bak saring | selisih tekanan (kapan harus dicuci) |
| Tandon | persen, dan garis 12 jam terakhir |

Setiap angka punya batang kecil yang menunjukkan **rentang normalnya**. Titik di dalam: abu-abu. Di luar: kuning atau merah, **dan** bentuknya berubah menjadi segitiga.

**Alarm, hanya enam**: tandon di bawah 30%, tandon di atas 95%, kedua pompa mati, kekeruhan melebihi batas, klorin di luar batas, data berhenti datang. Masing-masing dengan satu kalimat tindakan dan nomor telepon.

**Kalau tidak ditekan dalam 5 menit**: telepon ke orang kedua.

**Yang tidak ada**: animasi air mengalir, logo, tombol menyalakan pompa di layar utama. Tombol itu dua klik jauhnya, supaya tidak tertekan siku.`
    }
  ]
});

TOPICS.push({
  id: 'pabrik-oee',
  judul: 'OEE & Keseimbangan Lintasan: Ke Mana Waktunya Pergi?',
  kategori: 'sis-pabrik',
  tag: ['OEE', 'takt', 'keseimbangan lintasan', 'bottleneck', 'penyangga', 'ganti cetakan', 'SMED', 'kerugian produksi'],
  ringkas: 'Mesin yang "tidak pernah berhenti" sering hanya bekerja 60% dari yang bisa. Sisanya hilang dalam potongan lima detik.',

  fungsi: `**Mengukur berapa bagian dari kemampuan mesin yang benar-benar menjadi barang bagus, dan menemukan di mana sisanya hilang.**

Terpakai di:

- **Lini produksi** dan pengemasan
- **Dapur** rumah makan saat jam makan
- **Rumah sakit**: ruang operasi
- **Pipa CI/CD**: berapa bagian waktunya yang menghasilkan rilis?`,

  feynman: {
    inti: `Warung nasi goreng punya satu wajan. Buka 8 jam. Setengah jam hilang karena gas habis: **mesin tidak tersedia**. Satu porsi seharusnya 4 menit, tetapi rata-rata 5 menit karena bolak-balik mengambil telur: **lambat**. Tiga porsi gosong: **tidak bagus**.

Kalikan ketiganya. 94% × 80% × 97% = 73%. Terasa buruk? Kebanyakan pabrik berada di 60%.

Kenapa dikalikan, bukan dirata-ratakan? Karena waktu yang hilang di tahap pertama tidak bisa menjadi porsi di tahap berikutnya.

Lalu pelajaran kedua. Kalau yang lambat adalah wajannya, membeli blender yang lebih cepat tidak menambah satu porsi pun. Satu jam yang hilang di wajan adalah satu jam yang hilang untuk **seluruh warung**. Satu jam di blender tidak ada artinya.`,
    istilah: [
      { awam: 'waktu jalan dibagi waktu yang direncanakan', teknis: 'ketersediaan (availability)' },
      { awam: 'kecepatan sebenarnya dibanding ideal', teknis: 'kinerja (performance)' },
      { awam: 'yang bagus dibagi semuanya', teknis: 'mutu (quality)' },
      { awam: 'satu barang harus selesai setiap sekian detik', teknis: 'waktu takt' },
      { awam: 'stasiun paling lambat', teknis: 'bottleneck' }
    ],
    uji: [
      'Kenapa OEE 100% yang dilaporkan hampir pasti salah hitung?',
      'Kenapa mempercepat mesin yang bukan bottleneck bisa memperburuk keadaan?',
      'Kenapa macet lima detik lebih sulit diperbaiki daripada rusak dua jam?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung OEE sebuah proses, menggambar kerugiannya, dan membagi pekerjaan ke beberapa stasiun.',
    alat: ['Stopwatch', 'Kertas coretan', 'Satu proses yang berulang (mencuci piring, mencetak, mengemas)', 'Python'],
    langkah: [
      { judul: 'Tentukan waktu idealnya', isi: 'Yang tercepat pernah dicapai dengan hasil bagus, bukan rata-rata.' },
      { judul: 'Amati satu jam', isi: 'Catat setiap berhenti di atas 5 detik, dan sebabnya.' },
      { judul: 'Hitung ketiganya', isi: 'Lalu kalikan.' },
      { judul: 'Ubah menjadi menit', isi: '"Hilang 96 menit karena macet kecil" lebih berguna daripada "P = 74%".' },
      { judul: 'Perbaiki yang terbesar', isi: 'Satu saja. Ukur lagi.' }
    ],
    cek: [
      'Waktu ideal tidak diubah supaya angkanya bagus',
      'Semua berhenti punya alasan tertulis',
      'OEE dipakai mencari masalah, bukan menilai orang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga angka yang tidak bisa dibohongi',

  konsep: `
**OEE = A × P × Q**

- \`A = waktu jalan/waktu terencana\`
- \`P = (waktu ideal × jumlah)/waktu jalan\`
- \`Q = bagus/jumlah\`

Disederhanakan: \`OEE = waktu ideal × jumlah bagus/waktu terencana\`. Kalau kamu hanya bisa mengukur satu hal, hitung yang bagus.

**Enam kerugian besar**

| Kelompok | Kerugian |
|---|---|
| Ketersediaan | rusak; ganti cetakan dan penyetelan |
| Kinerja | macet kecil; jalan lebih lambat |
| Mutu | cacat saat mulai; cacat saat berjalan |

Patokan yang sering dikutip: 85% kelas dunia, 60% biasa. Bandingkan dengan **dirimu bulan lalu**, bukan dengan pabrik lain.

**Takt** = waktu tersedia/permintaan. Pelanggan meminta 900 per hari dan waktunya 450 menit: takt 30 detik.

**Keseimbangan lintasan**: bagi tugas ke stasiun, setiap stasiun ≤ takt, urutannya dihormati.

- \`stasiun minimum = jumlah waktu tugas/takt\`, dibulatkan ke atas
- \`efisiensi = jumlah waktu tugas/(jumlah stasiun × takt)\`
- Cara cepat: kerjakan dulu tugas yang paling banyak ditunggu tugas lain

**Penyangga** di antara mesin: supaya macet satu mesin tidak menghentikan yang lain. Letakkan di sekitar bottleneck. Terlalu banyak penyangga menyembunyikan masalah dan menahan uang.

**Ganti cetakan (SMED)**: pisahkan pekerjaan yang bisa dilakukan **sambil mesin jalan** (menyiapkan alat, memanaskan cetakan) dari yang harus berhenti. Sering memotong separuhnya tanpa biaya.

Kapasitas dan jadwal produksi ada di ERP.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def oee(terencana, berhenti, ideal_dtk, jumlah, cacat):
    jalan = terencana - sum(berhenti.values())
    A = jalan / terencana
    P = ideal_dtk * jumlah / 60 / jalan
    Q = (jumlah - cacat) / jumlah
    if P > 1.0: raise ValueError(f"P = {P:.0%}: waktu idealnya terlalu longgar, atau ada waktu jalan yang tidak dicatat")
    hilang = {**berhenti, "lambat dan macet kecil": jalan * (1 - P), "cacat": jalan * P * (1 - Q)}
    return A * P * Q, (A, P, Q), dict(sorted(hilang.items(), key=lambda t: -t[1]))`,
      penjelasan: `
\`raise\` untuk P di atas 100% adalah baris terpenting. Mesin tidak bisa lebih cepat daripada idealnya. Kalau hitungannya berkata begitu, seseorang menetapkan "ideal" dari rata-rata supaya laporannya bagus. Menampilkan 108% dengan bangga adalah cara tercepat kehilangan kepercayaan.

\`hilang\` mengubah persen menjadi **menit**, dan mengurutkannya. Rapat pagi tidak butuh "OEE 61%". Rapat pagi butuh "kemarin 100 menit hilang karena macet kecil di mesin kemas".

Jumlah semua \`hilang\` ditambah waktu produktif harus persis sama dengan waktu terencana. Kalau tidak, ada yang belum tercatat.
`
    }
  ],

  kode: {
    python: String.raw`# OEE satu giliran, kerugian dalam menit, bottleneck, penyangga, dan membagi tugas ke stasiun
import math, random
random.seed(131)
T, stop, ideal, n, cacat = 450, {"rusak": 42, "ganti cetakan": 28}, 1.2, 14000, 350
jalan = T - sum(stop.values()); A, P, Q = jalan / T, ideal * n / 60 / jalan, (n - cacat) / n
print(f"1) Ketersediaan {A:.0%} x kinerja {P:.0%} x mutu {Q:.1%} = OEE {A * P * Q:.0%}  (rata-rata biasa: {(A + P + Q) / 3:.0%}, terdengar jauh lebih baik)")
H = {**stop, "lambat dan macet kecil": jalan * (1 - P), "cacat": jalan * P * (1 - Q)}; print("   hilang: " + ", ".join(f"{k} {v:.0f} menit" for k, v in sorted(H.items(), key=lambda t: -t[1])) + f"; produktif {T * A * P * Q:.0f} menit, jumlah {sum(H.values()) + T * A * P * Q:.0f}")
print("   kalau waktu 'ideal' diubah menjadi 1,75 detik: kinerja " + f"{1.75 * n / 60 / jalan:.0%}, OEE {A * 1.75 * n / 60 / jalan * Q:.0%}, barangnya tetap {n - cacat}")

def lini(laju, sangga, macet=(.004, 45), n=60000, benih=2):
    r = random.Random(benih); B = [0] * (len(laju) - 1); sisa = [0] * len(laju); maju = [0.0] * len(laju); jadi = 0
    for _ in range(n):
        for i in reversed(range(len(laju))):
            if sisa[i]: sisa[i] -= 1; continue
            if r.random() < macet[0]: sisa[i] = max(1, int(r.expovariate(1 / macet[1]))); continue
            if maju[i] < 1: maju[i] += laju[i]
            if maju[i] >= 1 and (i == 0 or B[i - 1] > 0) and (i == len(laju) - 1 or B[i] < sangga):
                maju[i] -= 1
                if i: B[i - 1] -= 1
                if i < len(laju) - 1: B[i] += 1
                else: jadi += 1
    return jadi / n * 3600
print("\n2) Tiga mesin berurutan (buah per detik), penyangga 20: barang per jam")
for nm, L in (("sekarang 0,50 - 0,30 - 0,45", (.5, .3, .45)), ("mesin pertama dipercepat ke 0,70", (.7, .3, .45)), ("mesin tengah dipercepat ke 0,36", (.5, .36, .45))): print(f"   {nm:<34} {lini(L, 20):5.0f}")
print("\n3) Tiga mesin yang sama cepat, setiap mesin macet 15% dari waktu: berapa penyangganya?"); print("   " + ", ".join(f"{s}: {lini((.4, .4, .4), s):.0f}/jam" for s in (1, 5, 20, 60, 200)))

TUGAS = {"a": (15, ""), "b": (10, "a"), "c": (10, "b"), "d": (7, "c"), "e": (18, "b"), "f": (9, "d"), "g": (16, ""), "h": (17, "be")}
def ikut(t): return {u for u, (_, p) in TUGAS.items() if t in p} | {w for u, (_, p) in TUGAS.items() if t in p for w in ikut(u)}
def bagi(takt, kunci):
    selesai, S = set(), [[]]
    while len(selesai) < len(TUGAS):
        siap = [t for t, (d, p) in TUGAS.items() if t not in selesai and set(p) <= selesai]; muat = [t for t in siap if sum(TUGAS[x][0] for x in S[-1]) + TUGAS[t][0] <= takt]
        if muat: t = max(muat, key=kunci); S[-1].append(t); selesai.add(t)
        else: S.append([])
    return S
total = sum(d for d, _ in TUGAS.values()); print(f"\n4) Delapan tugas, {total} detik, permintaan 900 per 450 menit -> takt 30 detik, minimal {math.ceil(total / 30)} stasiun")
for nm, k in (("menurut abjad", lambda t: -ord(t)), ("yang paling banyak ditunggu", lambda t: sum(TUGAS[x][0] for x in ikut(t) | {t}))): S = bagi(30, k); print(f"   {nm:<28} {len(S)} stasiun, efisiensi {total / len(S) / 30:.0%}: " + " | ".join(f"{''.join(s)} {sum(TUGAS[x][0] for x in s)}" for s in S))`
  },

  output: `1) Ketersediaan 84% x kinerja 74% x mutu 97.5% = OEE 61%  (rata-rata biasa: 85%, terdengar jauh lebih baik)
   hilang: lambat dan macet kecil 100 menit, rusak 42 menit, ganti cetakan 28 menit, cacat 7 menit; produktif 273 menit, jumlah 450
   kalau waktu 'ideal' diubah menjadi 1,75 detik: kinerja 107%, OEE 88%, barangnya tetap 13650

2) Tiga mesin berurutan (buah per detik), penyangga 20: barang per jam
   sekarang 0,50 - 0,30 - 0,45          839
   mesin pertama dipercepat ke 0,70     841
   mesin tengah dipercepat ke 0,36      980

3) Tiga mesin yang sama cepat, setiap mesin macet 15% dari waktu: berapa penyangganya?
   1: 862/jam, 5: 913/jam, 20: 1016/jam, 60: 1109/jam, 200: 1170/jam

4) Delapan tugas, 102 detik, permintaan 900 per 450 menit -> takt 30 detik, minimal 4 stasiun
   menurut abjad                5 stasiun, efisiensi 68%: ab 25 | cdf 26 | e 18 | g 16 | h 17
   yang paling banyak ditunggu  4 stasiun, efisiensi 85%: ab 25 | ec 28 | hd 24 | gf 25`,

  proyek: [
    {
      nama: '99,9% yang hanya menghitung sepertiganya (CMS perusahaan pertanian presisi, RPL)',
      isi: `Dokumen kebutuhan yang disusun kelompokku untuk situs perusahaan pertanian presisi menulis ketersediaan **99,9%**. Itu hanya huruf A. Situs yang menyala tetapi butuh 20 detik untuk terbuka tetap terhitung "tersedia". Formulir calon pelanggan yang gagal tersimpan juga.

Untungnya dokumen yang sama juga menulis huruf P. Dasbor dimuat paling lama 3 detik di jaringan 4G, dan 1.000 baris calon pelanggan tampil dalam waktu kurang dari 2 detik. Huruf Q butuh pertanyaan sendiri, dan mudah terlupa: berapa persen formulir yang dikirim harus **benar-benar masuk**?

Kalau ketiganya digabung seperti OEE, laporannya menjadi satu kalimat yang dimengerti pemilik usaha: "Dari 100 orang yang mengisi formulir, berapa yang dilayani tepat waktu dan datanya sampai?" Misalnya 99,9% × 95% × 98% = 93%. Tujuh calon pelanggan dari setiap seratus hilang, di situs yang "selalu menyala".`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung waktu ideal dari rata-rata.', kenapa: 'Kinerja selalu mendekati 100%, dan masalahnya hilang dari laporan.', benar: 'Pakai kecepatan rancangan mesinnya.' },
    { salah: 'Memberi target OEE kepada setiap mesin.', kenapa: 'Mesin yang bukan bottleneck menimbun barang setengah jadi.', benar: 'Target hanya untuk bottleneck.' },
    { salah: 'Memakai OEE untuk menilai operator.', kenapa: 'Berhenti kecil tidak lagi dicatat.', benar: 'Pakai untuk memilih perbaikan.' },
    { salah: 'Menambah orang di setiap stasiun.', kenapa: 'Yang menentukan tetap yang paling lambat.', benar: 'Bagi ulang tugasnya menurut takt.' }
  ],

  analogi: `Bayangkan **lima orang memindahkan ember** untuk memadamkan api.

Kalau orang ketiga lambat, orang pertama yang gesit hanya menumpuk ember di depannya. Kakinya basah, dan apinya tetap sama besar.

Pindahkan orang yang gesit **ke sebelah orang ketiga**. Itu keseimbangan lintasan. Dan beri dua ember cadangan di depannya, supaya ia tidak pernah menunggu. Itu penyangga.`,

  latihan: [
    'Waktu terencana 480 menit, berhenti 60 menit, ideal 2 detik per buah, dibuat 10.500, cacat 210. Hitung A, P, Q, dan OEE.',
    'Permintaan 600 per hari dengan waktu 7 jam. Berapa takt-nya? Pekerjaan totalnya 150 detik: minimal berapa stasiun?',
    'Mesin 1 menghasilkan 100 per jam, mesin 2 80, mesin 3 120. Berapa hasil lininya? Berapa kalau mesin 1 dinaikkan menjadi 150?',
    'Tulis program yang membaca catatan kejadian mesin (jam, keadaan) dan menghasilkan laporan kerugian beserta macet kecilnya.',
    'Ruang fotokopi kampus antre panjang jam 12–13 dengan 2 mesin. Terapkan OEE, takt, dan SMED.'
  ],
  kunci: [
    {
      petunjuk: 'Waktu jalan 420 menit.',
      jawab: `A = 420/480 = **87,5%**

P = 2 × 10.500/60/420 = 350/420 = **83,3%**

Q = 10.290/10.500 = **98%**

OEE = **71,5%**. Periksa: 2 × 10.290/60/480 = 71,5%.`
    },
    {
      petunjuk: 'Waktu dibagi permintaan.',
      jawab: `25.200/600 = **42 detik**

150/42 = 3,6 → **4 stasiun**`
    },
    {
      petunjuk: 'Yang paling lambat menentukan.',
      jawab: `**80 per jam**

Tetap **80**. Mesin 1 hanya menimbun 70 buah per jam di depan mesin 2.`
    },
    {
      petunjuk: 'Ukur lamanya setiap keadaan. Pisahkan yang di bawah lima menit.',
      bahasa: 'python',
      kode: `CATATAN = """07:00 jalan
07:48 henti kertas macet
07:50 jalan
08:20 henti kertas macet
08:21 jalan
08:55 henti motor panas
09:27 jalan
10:05 henti kertas macet
10:08 jalan
10:30 henti ganti cetakan
10:55 jalan
11:40 henti kertas macet
11:42 jalan
12:00 selesai"""
m = lambda j: int(j[:2]) * 60 + int(j[3:])
B = [b.split(" ", 2) for b in CATATAN.splitlines()]; kecil, besar, jalan = {}, {}, 0
for a, b in zip(B, B[1:]):
    d = m(b[0]) - m(a[0])
    if a[1] == "jalan": jalan += d
    else: K = kecil if d <= 5 else besar; k = K.setdefault(a[2], [0, 0]); k[0] += 1; k[1] += d
total = m(B[-1][0]) - m(B[0][0]); ideal, jumlah, cacat = 3.0, 3900, 60
print(f"terencana {total} menit, jalan {jalan} menit")
for n, K in (("berhenti besar", besar), ("macet kecil", kecil)):
    for s, (k, d) in sorted(K.items(), key=lambda t: -t[1][1]): print(f"  {n}: {s}, {k} kali, {d} menit")
mk = sum(d for _, d in kecil.values()); A = (jalan + mk) / total; P = ideal * jumlah / 60 / (jalan + mk); Q = 1 - cacat / jumlah
print(f"A {A:.0%} x P {P:.0%} x Q {Q:.0%} = OEE {A * P * Q:.0%}; melambat tanpa berhenti: {jalan - ideal * jumlah / 60:.0f} menit")`,
      keluaran: `terencana 300 menit, jalan 235 menit
  berhenti besar: motor panas, 1 kali, 32 menit
  berhenti besar: ganti cetakan, 1 kali, 25 menit
  macet kecil: kertas macet, 4 kali, 8 menit
A 81% x P 80% x Q 98% = OEE 64%; melambat tanpa berhenti: 40 menit`,
      catatan: 'Kerugian terbesarnya bukan motor yang panas, melainkan **melambat tanpa berhenti**. Tidak ada satu baris pun di catatan yang menyebutnya. Ia hanya terlihat dari hitungan.'
    },
    {
      petunjuk: 'Ukur jam sibuknya saja. Di luar jam itu, tidak ada masalah.',
      jawab: `**Takt**: 90 orang dalam 60 menit = 40 detik per orang. Waktu melayani sekarang rata-rata 100 detik dengan 2 mesin = 50 detik per orang. Kurang 10 detik. Itulah antreannya.

**OEE jam 12–13**

- A: 5 menit menunggu kertas, 4 menit macet → 85%
- P: mesinnya bisa 40 lembar per menit, tetapi **menganggur** saat orang membuka berkas dari ponsel, memilih halaman, dan membayar → 40%
- Q: 3% salah cetak

**Masalahnya P, bukan mesinnya.** Membeli mesin ketiga tidak menyentuhnya.

**SMED**: pindahkan pekerjaan ke luar mesin

1. Kirim berkas lewat formulir **sebelum** datang, dengan pilihan bolak-balik dan jumlahnya
2. Satu meja khusus untuk membuka berkas dan membayar. Mesin hanya mencetak
3. Kertas diisi penuh jam 11.45, bukan saat habis
4. Jilid dikerjakan di meja lain, dan boleh diambil jam 14

**Hasil yang diharapkan**: waktu di mesin turun dari 100 menjadi sekitar 50 detik. Dengan 2 mesin = 25 detik per orang, di bawah takt. Biayanya satu formulir dan satu meja.`
    }
  ]
});

TOPICS.push({
  id: 'pabrik-mutu',
  judul: 'Kendali Mutu: Bagan Kendali, Cpk & Pemeriksaan Kamera',
  kategori: 'sis-pabrik',
  tag: ['SPC', 'bagan kendali', 'Cp', 'Cpk', 'gauge R&R', 'inspeksi kamera', 'kesalahan jenis satu', 'penyetelan berlebihan'],
  ringkas: 'Kalau setiap produk yang meleset langsung kamu setel ulang mesinnya, hasilnya justru makin berantakan.',

  fungsi: `**Membedakan goyangan yang wajar dari tanda bahwa mesinnya berubah, sebelum barangnya menjadi cacat.**

Terpakai di:

- **Ukuran** dan berat produk
- **Laboratorium** dan rumah sakit
- **Waktu tanggap server**
- **Pemeriksaan** dengan kamera`,

  feynman: {
    inti: `Lempar panah ke papan sepuluh kali dengan cara yang sama persis. Tidak akan jatuh di lubang yang sama. Ada **goyangan wajar** yang memang milikmu.

Sekarang anak panah kesebelas jatuh 2 cm ke kanan. Kamu menggeser bidikan ke kiri. Berikutnya jatuh 3 cm ke kiri. Kamu geser ke kanan. Setelah seratus lemparan, hasilnya **lebih menyebar** daripada kalau kamu tidak pernah menggeser. Kamu mengejar kebetulan.

Bagan kendali memberi tahu kapan boleh menggeser. Ia menggambar dua garis: selama titiknya di antara garis itu, **jangan sentuh apa pun**. Di luar garis, atau delapan kali berturut-turut di satu sisi, berarti ada yang benar-benar berubah. Cari sebabnya.

Pertanyaan kedua yang berbeda: apakah goyangan wajarmu muat di dalam lingkaran yang diminta pembeli? Kalau tidak, tidak ada bidikan yang bisa menolong. Kamu butuh cara melempar yang lain.`,
    istilah: [
      { awam: 'goyangan yang memang milik prosesnya', teknis: 'variasi umum (common cause)' },
      { awam: 'perubahan yang ada sebabnya', teknis: 'variasi khusus (special cause)' },
      { awam: 'grafik dengan dua garis batas', teknis: 'bagan kendali' },
      { awam: 'batas yang diminta pembeli', teknis: 'batas spesifikasi' },
      { awam: 'lebar spesifikasi dibanding goyangan', teknis: 'Cp dan Cpk' }
    ],
    uji: [
      'Kenapa batas kendali tidak boleh diisi dengan batas spesifikasi?',
      'Bagaimana proses bisa stabil dan tetap menghasilkan barang cacat?',
      'Kenapa kamera pemeriksa yang 95% tepat bisa membuang lebih banyak barang bagus daripada barang cacat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat bagan kendali, menghitung Cpk, dan memeriksa apakah alat ukurmu cukup baik.',
    alat: ['Timbangan dapur ketelitian 1 g', 'Dua puluh bungkus barang yang sama', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Ukur 20 kelompok berisi 5', isi: 'Diambil berurutan, bukan dipilih.' },
      { judul: 'Hitung rata-rata dan rentang tiap kelompok', isi: 'Rentang = terbesar − terkecil.' },
      { judul: 'Gambar batasnya', isi: 'Dari datamu sendiri, bukan dari keinginan pembeli.' },
      { judul: 'Periksa stabil dulu', isi: 'Baru hitung Cpk.' },
      { judul: 'Uji alat ukurnya', isi: 'Ukur benda yang sama 10 kali, oleh dua orang.' }
    ],
    cek: [
      'Titik di luar batas dicari sebabnya, bukan dihapus',
      'Cpk tidak dilaporkan untuk proses yang tidak stabil',
      'Orang yang mengukur tidak tahu hasil orang lain'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dua garis yang dihitung dari dirinya sendiri',

  konsep: `
**Bagan X̄–R** untuk kelompok berisi 5

- \`batas X̄ = rata-rata ± 0,577·R̄\`
- \`batas R = 0 sampai 2,114·R̄\`
- \`σ ≈ R̄/2,326\`

**Tanda perubahan** (sebagian aturan Western Electric dan Nelson)

1. Satu titik di luar 3σ
2. Delapan titik berturut-turut di satu sisi
3. Enam titik naik terus atau turun terus
4. Dua dari tiga titik di luar 2σ di sisi yang sama

Makin banyak aturan, makin cepat menangkap, dan makin sering salah alarm.

**Kemampuan proses**

- \`Cp = (BSA − BSB)/6σ\`: seandainya tepat di tengah
- \`Cpk = min(BSA − μ, μ − BSB)/3σ\`: keadaan sebenarnya

| Cpk | Cacat kira-kira |
|---|---|
| 0,67 | 45.500 per juta |
| 1,00 | 2.700 per juta |
| 1,33 | 64 per juta |
| 1,67 | 0,6 per juta |

(untuk proses di tengah dan sebaran normal)

Cp tinggi dan Cpk rendah: **geser** saja mesinnya, murah. Cp rendah: goyangannya terlalu besar, mahal.

**Alat ukurnya juga bergoyang** (gauge R&R)

\`σ²_terlihat = σ²_barang + σ²_alat\`

Bagian alat di bawah 10% baik, di atas 30% tidak bisa dipakai.

**Pemeriksaan kamera**: dua macam salah. Meloloskan yang cacat, atau membuang yang bagus. Kalau cacatnya jarang, yang terbuang hampir semuanya bagus. Obatnya: yang ditolak kamera dilihat **sekali lagi** oleh orang atau kamera kedua.

**Mutu tidak bisa diperiksa masuk.** Memeriksa hanya memilah. Yang mengurangi cacat adalah memperbaiki prosesnya. Pengujian penerimaan lot ada di Uji Kualitas Sistem Komputer.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`A2, D4, d2 = 0.577, 2.114, 2.326                        # tetapan untuk kelompok berisi 5

def bagan(kelompok):
    X = [sum(k) / len(k) for k in kelompok]; R = [max(k) - min(k) for k in kelompok]
    xb, rb = sum(X) / len(X), sum(R) / len(R)
    return X, R, (xb - A2 * rb, xb, xb + A2 * rb), D4 * rb, rb / d2

def tanda(X, batas):
    bawah, tengah, atas = batas; T = [(i, "di luar batas") for i, x in enumerate(X) if not bawah <= x <= atas]
    for i in range(7, len(X)):
        sisi = [x > tengah for x in X[i - 7:i + 1]]
        if all(sisi) or not any(sisi): T.append((i, "delapan di satu sisi"))
    return T`,
      penjelasan: `
Batasnya dihitung dari **rentang di dalam kelompok**, bukan dari simpangan seluruh data. Itu disengaja. Lima barang berturut-turut hanya mengandung goyangan wajar. Kalau mesinnya bergeser di tengah hari, simpangan seluruh data ikut membesar, dan batasnya melebar sehingga pergeseran itu tidak terlihat.

\`BSA\` dan \`BSB\` tidak muncul di mana pun. Bagan kendali tidak tahu apa yang diinginkan pembeli. Ia hanya bertanya: "Apakah mesin ini masih mesin yang sama dengan kemarin?"

Fungsi \`tanda\` tidak memutuskan apa-apa. Ia memanggil orang. Yang mencari sebabnya tetap orang.
`
    }
  ],

  kode: {
    python: String.raw`# Mengejar kebetulan, kapan bagan berbunyi, Cp dan Cpk, alat ukur yang bergoyang, dan kamera pemeriksa
import math, random
from statistics import NormalDist
random.seed(141); g = random.gauss; F = NormalDist().cdf
sd = lambda x: math.sqrt(sum((v - sum(x) / len(x)) ** 2 for v in x) / (len(x) - 1))
print("1) Mesin yang sebenarnya stabil, 20.000 barang, goyangan wajar 1,00")
for n, k in (("dibiarkan", 0), ("disetel setengah dari melesetnya", .5), ("disetel sebesar melesetnya", 1)):
    s, X = 0.0, []
    for _ in range(20000): x = s + g(0, 1); X.append(x); s -= k * x if k else 0
    print(f"   {n:<33} goyangannya {sd(X):.2f}")

def sampai(geser, delapan, n=3000):
    T = []
    for _ in range(n):
        sisi, run = 0, 0
        for t in range(1, 5000):
            x = g(geser, 1 / math.sqrt(5)); s = 1 if x > 0 else -1; run = run + 1 if s == sisi else 1; sisi = s
            if abs(x) > 3 / math.sqrt(5) or (delapan and run >= 8): break
        T.append(t)
    return sum(T) / n
print("\n2) Rata-rata berapa kelompok sampai bagan berbunyi?")
for d in (0, .5, 1, 2): a, b = sampai(d, False), sampai(d, True); print(f"   mesin bergeser {d:<3} sigma: hanya aturan 3 sigma {a:5.1f}, ditambah delapan sesisi {b:5.1f}" + ("   <- alarm palsu" if d == 0 else ""))

print("\n3) Batas pembeli 100 +- 3 gram")
for n, mu, s in (("goyang kecil, tepat di tengah", 100, .7), ("goyang kecil, bergeser", 101.6, .7), ("goyang besar, tepat di tengah", 100, 1.6)): cp, cpk = 6 / 6 / s, min(103 - mu, mu - 97) / 3 / s; print(f"   {n:<31} Cp {cp:.2f}, Cpk {cpk:.2f}, cacat {(F((97 - mu) / s) + 1 - F((103 - mu) / s)) * 1e6:7.0f} per juta")

print("\n4) Goyangan barang 0,7 g, diukur dengan alat yang juga bergoyang")
for a in (.1, .4, .9): t = math.sqrt(.49 + a * a); print(f"   alat {a} g: terlihat {t:.2f} g, bagian alat {a / t:.0%} -> Cpk yang dilaporkan {1 / t:.2f} (sebenarnya {1 / .7:.2f})")

print("\n5) Sejuta barang, 0,5% cacat. Kamera menangkap 95% cacat dan salah membuang 3% yang bagus")
B, C = 995000, 5000
for n, buang_bagus, lolos in (("kamera saja", B * .03, C * .05), ("yang ditolak dilihat lagi oleh orang (98% benar)", B * .03 * .02, C * .05 + C * .95 * .02)): print(f"   {n:<49} bagus terbuang {buang_bagus:6.0f}, cacat lolos {lolos:4.0f}, dari yang dibuang benar cacat {(C - lolos) / (C - lolos + buang_bagus):.0%}")`
  },

  output: `1) Mesin yang sebenarnya stabil, 20.000 barang, goyangan wajar 1,00
   dibiarkan                         goyangannya 1.00
   disetel setengah dari melesetnya  goyangannya 1.16
   disetel sebesar melesetnya        goyangannya 1.41

2) Rata-rata berapa kelompok sampai bagan berbunyi?
   mesin bergeser 0   sigma: hanya aturan 3 sigma 375.3, ditambah delapan sesisi 152.7   <- alarm palsu
   mesin bergeser 0.5 sigma: hanya aturan 3 sigma  32.6, ditambah delapan sesisi  12.1
   mesin bergeser 1   sigma: hanya aturan 3 sigma   4.5, ditambah delapan sesisi   3.9
   mesin bergeser 2   sigma: hanya aturan 3 sigma   1.1, ditambah delapan sesisi   1.1

3) Batas pembeli 100 +- 3 gram
   goyang kecil, tepat di tengah   Cp 1.43, Cpk 1.43, cacat      18 per juta
   goyang kecil, bergeser          Cp 1.43, Cpk 0.67, cacat   22750 per juta
   goyang besar, tepat di tengah   Cp 0.62, Cpk 0.62, cacat   60793 per juta

4) Goyangan barang 0,7 g, diukur dengan alat yang juga bergoyang
   alat 0.1 g: terlihat 0.71 g, bagian alat 14% -> Cpk yang dilaporkan 1.41 (sebenarnya 1.43)
   alat 0.4 g: terlihat 0.81 g, bagian alat 50% -> Cpk yang dilaporkan 1.24 (sebenarnya 1.43)
   alat 0.9 g: terlihat 1.14 g, bagian alat 79% -> Cpk yang dilaporkan 0.88 (sebenarnya 1.43)

5) Sejuta barang, 0,5% cacat. Kamera menangkap 95% cacat dan salah membuang 3% yang bagus
   kamera saja                                       bagus terbuang  29850, cacat lolos  250, dari yang dibuang benar cacat 14%
   yang ditolak dilihat lagi oleh orang (98% benar)  bagus terbuang    597, cacat lolos  345, dari yang dibuang benar cacat 89%`,

  proyek: [
    {
      nama: 'Percobaan: dua puluh bungkus dan satu timbangan dapur',
      isi: `Percobaan ini bisa dilakukan di meja makan. Timbang 20 bungkus mi instan atau kopi saset yang sama, satu per satu, dan tulis beratnya. Lalu timbang **satu** bungkus yang sama sepuluh kali, dengan mengangkat dan menaruhnya lagi setiap kali.

Bandingkan dua sebaran itu. Dengan timbangan dapur berketelitian 1 gram, sangat mungkin sebaran dari satu bungkus hampir sama lebarnya dengan sebaran 20 bungkus. Artinya yang kamu ukur sebagian besar adalah **timbanganmu**, bukan pabrik minya.

Itu pelajaran gauge R&R dalam lima menit. Sebelum berkata "produk ini tidak konsisten", buktikan dulu alat ukurnya konsisten. Hal yang sama berlaku untuk mengukur kecepatan program: jalankan program yang **sama** sepuluh kali, dan lihat seberapa lebar goyangannya, sebelum mengumumkan bahwa versi baru 4% lebih cepat.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menggambar batas spesifikasi di bagan kendali.', kenapa: 'Proses yang berubah tidak terlihat sampai cacat.', benar: 'Hitung batasnya dari datanya.' },
    { salah: 'Menyetel mesin setiap ada yang meleset.', kenapa: 'Goyangannya membesar 41%.', benar: 'Sentuh hanya saat ada tandanya.' },
    { salah: 'Melaporkan Cpk dari 10 barang.', kenapa: 'Taksirannya bisa 1,0 atau 1,8.', benar: 'Minimal 50–100 barang, dari proses yang stabil.' },
    { salah: 'Menambah pemeriksa untuk mengurangi cacat.', kenapa: 'Cacatnya tetap dibuat, hanya ditemukan.', benar: 'Cari sebabnya di proses.' }
  ],

  analogi: `Bayangkan **menimbang badan setiap pagi**.

Naik 0,6 kg hari ini. Panik, tidak makan siang. Turun 0,4 besok. Senang, makan dua porsi. Padahal keduanya hanya air dan sarapan.

Orang yang bijak melihat rata-rata mingguan. Delapan minggu berturut-turut di atas rata-rata? **Itu** baru cerita. Satu pagi bukan cerita.`,

  latihan: [
    'Rata-rata dari semua kelompok 50,2 dan R̄ = 1,5 (kelompok 5). Hitung batas kendali X̄ dan taksiran σ.',
    'Batas pembeli 48–52, μ = 50,8, σ = 0,5. Hitung Cp dan Cpk. Apa yang harus dilakukan?',
    'Sebaran yang terlihat 2,0 dan sebaran alatnya 1,2. Berapa sebaran barang yang sebenarnya?',
    'Tulis pemeriksa aliran data yang belajar batasnya dari 25 kelompok pertama, lalu melaporkan perubahan dan **kapan kira-kira mulainya**.',
    'Tim perangkat lunak ingin memantau "waktu tanggap halaman" dengan bagan kendali. Apa yang harus disesuaikan, karena datanya bukan berat barang?'
  ],
  kunci: [
    {
      petunjuk: '0,577 × R̄ dan R̄/2,326.',
      jawab: `50,2 ± 0,87 → **49,33 sampai 51,07**

σ ≈ 1,5/2,326 = **0,64**`
    },
    {
      petunjuk: 'Cp memakai lebar, Cpk memakai sisi terdekat.',
      jawab: `Cp = 4/3 = **1,33**

Cpk = (52 − 50,8)/1,5 = **0,80**

Prosesnya mampu, hanya bergeser 0,8 dari tengah. Setel mesinnya ke 50, dan Cpk menjadi 1,33 tanpa membeli apa pun.`
    },
    {
      petunjuk: 'Ragam dijumlahkan, bukan simpangannya.',
      jawab: `√(4 − 1,44) = **1,6**

Alatnya menyumbang 60% dari sebaran yang terlihat. Ganti alatnya sebelum memperbaiki mesinnya.`
    },
    {
      petunjuk: 'Setelah alarm, cari titik pembagi yang membuat dua bagian paling berbeda.',
      bahasa: 'python',
      kode: `import math, random
random.seed(16)
def aliran(n, mulai, geser):
    return [[random.gauss(20 + (geser if t >= mulai else 0), .5) for _ in range(5)] for t in range(n)]
def pantau(K, latih=25):
    X = [sum(k) / 5 for k in K]; R = [max(k) - min(k) for k in K]
    xb, rb = sum(X[:latih]) / latih, sum(R[:latih]) / latih; b = .577 * rb; sisi = run = 0
    for t in range(latih, len(X)):
        s = X[t] > xb; run = run + 1 if s == sisi else 1; sisi = s
        sebab = "di luar batas" if abs(X[t] - xb) > b else "delapan di satu sisi" if run >= 8 else None
        if sebab:
            def beda(c): a, z = X[latih:c], X[c:t + 1]; return (sum(z) / len(z) - xb) ** 2 * len(z)
            c = max(range(latih, t + 1), key=beda); z = X[c:t + 1]
            return t, sebab, c, sum(z) / len(z) - xb
    return None
for geser in (0, .25, .5, 1.0):
    h = pantau(aliran(120, 60, geser))
    print(f"geser {geser:<4} di kelompok 60: " + (f"berbunyi di {h[0]} ({h[1]}), diduga mulai di {h[2]}, besarnya sekitar {h[3]:+.2f}" if h else "tidak berbunyi sampai akhir"))`,
      keluaran: `geser 0    di kelompok 60: tidak berbunyi sampai akhir
geser 0.25 di kelompok 60: berbunyi di 39 (di luar batas), diduga mulai di 38, besarnya sekitar -0.59
geser 0.5  di kelompok 60: berbunyi di 63 (di luar batas), diduga mulai di 60, besarnya sekitar +0.59
geser 1.0  di kelompok 60: berbunyi di 60 (di luar batas), diduga mulai di 60, besarnya sekitar +1.16`,
      catatan: `Baris kedua adalah **alarm palsu**: ia berbunyi di kelompok 39, padahal mesinnya baru bergeser di kelompok 60. Dengan aturan 3σ dan delapan sesisi, itu terjadi rata-rata sekali setiap 150 kelompok, jadi alarm berarti "periksa", bukan "setel".

"Kapan mulainya" lebih berguna daripada alarmnya. Dengan jam itu, orang bisa bertanya: "Apa yang terjadi jam dua siang? Oh, ganti gulungan bahan."`
    },
    {
      petunjuk: 'Waktu tanggap tidak pernah negatif, berekor panjang, dan ramai di jam tertentu.',
      jawab: `**Yang disesuaikan**

- **Bentuknya**: ekor panjang membuat rata-rata melompat karena satu permintaan 30 detik. Pakai **median** dan **persentil 95** per 5 menit, masing-masing dengan bagannya sendiri. Atau pakai logaritmanya
- **Musimnya**: jam 9 pagi memang lebih lambat daripada jam 3. Bandingkan dengan jam yang sama minggu lalu, bukan dengan satu jam sebelumnya
- **Jumlahnya**: 5 menit dengan 12 permintaan sangat bergoyang. Batasnya melebar mengikuti \`1/√n\`, atau gabungkan waktunya

**Tanda yang dipakai**: di luar batas dua kali berturut-turut, dan delapan sesisi. Aturan lain dimatikan dulu, supaya tidak dibanjiri.

**Garis tegak di grafik untuk setiap rilis.** Ini yang paling berguna: "geser 40 ms mulai pukul 14.05" tepat di sebelah garis rilis 14.03.

**Batas spesifikasi tetap terpisah**: janji ke pengguna 800 ms. Bisa saja bagannya berbunyi padahal masih jauh di bawah 800. Itu bagus: kamu tahu ada yang berubah **sebelum** pengguna merasakannya.`
    }
  ]
});

TOPICS.push({
  id: 'pabrik-rawat',
  judul: 'Perawatan Prediktif: Getaran, FFT & Umur yang Tersisa',
  kategori: 'sis-pabrik',
  tag: ['perawatan prediktif', 'getaran', 'FFT', 'bantalan', 'BPFO', 'umur sisa', 'penggantian berkala', 'kurtosis'],
  ringkas: 'Mesin selalu mengeluh sebelum mati. Masalahnya, ia mengeluh dalam bahasa frekuensi.',

  fungsi: `**Mengetahui bagian mana yang akan rusak, dan memperbaikinya di waktu yang paling murah.**

Terpakai di:

- **Motor, pompa, dan kipas** pabrik
- **Turbin angin** dan kereta
- **Lift** dan eskalator
- **Cakram dan baterai** di pusat data`,

  feynman: {
    inti: `Bannya berbunyi "dug, dug, dug" mengikuti putaran. Kamu tahu masalahnya ada di ban, bukan di mesin, **karena iramanya**. Kalau bunyinya lebih cepat dari putaran ban, mungkin bantalannya.

Mesin juga begitu. Setiap bagian punya irama sendiri. Tidak seimbang: satu kali per putaran. Miring: dua kali. Bantalan cacat: angka aneh seperti 2,9 kali, karena bolanya menggelinding lebih lambat daripada porosnya.

Semua irama itu bercampur menjadi satu dengung. **FFT** memisahkannya, seperti telinga yang bisa mendengar gitar dan drum dalam satu lagu.

Lalu pertanyaan yang lebih penting daripada teknologinya: **kapan** diganti? Terlalu cepat: membuang barang yang masih baik. Terlambat: mesinnya berhenti di hari paling sibuk. Untuk lampu yang murah, tunggu saja sampai mati. Untuk rem, jangan.`,
    istilah: [
      { awam: 'memisahkan dengung menjadi iramanya', teknis: 'FFT (spektrum)' },
      { awam: 'sekali per putaran', teknis: '1× RPM' },
      { awam: 'irama cacat di cincin luar bantalan', teknis: 'BPFO' },
      { awam: 'seberapa tajam hentakannya', teknis: 'kurtosis' },
      { awam: 'perkiraan sisa waktu sampai rusak', teknis: 'umur sisa (RUL)' }
    ],
    uji: [
      'Kenapa penggantian berkala percuma untuk barang yang rusaknya acak?',
      'Kenapa getaran total bisa tampak normal padahal bantalannya sudah retak?',
      'Kenapa ramalan umur sisa harus berupa rentang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merekam getaran sebuah kipas, menemukan iramanya, dan memilih cara perawatan yang masuk akal.',
    alat: ['Ponsel atau sensor ADXL345', 'Kipas angin', 'Selotip dan koin', 'Python'],
    langkah: [
      { judul: 'Rekam saat sehat', isi: '10 detik, minimal 400 kali per detik. Simpan sebagai acuan.' },
      { judul: 'Hitung putarannya', isi: 'RPM/60 = 1×.' },
      { judul: 'Tempelkan koin di satu bilah', isi: 'Kecil saja, kecepatan rendah, dan jauhkan wajahmu.' },
      { judul: 'Rekam lagi, bandingkan spektrumnya', isi: 'Puncak mana yang tumbuh?' },
      { judul: 'Tulis tabel perawatannya', isi: 'Bagian, cara rusaknya, dan kapan diperiksa.' }
    ],
    cek: [
      'Rekaman selalu di titik, arah, dan kecepatan yang sama',
      'Yang dibandingkan perubahan, bukan nilai mutlaknya',
      'Setiap peringatan berujung pada satu keputusan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mendengar satu nada di tengah kebisingan',

  konsep: `
**Empat strategi**

| Strategi | Kapan cocok |
|---|---|
| Tunggu sampai rusak | murah, tidak berbahaya, ada cadangan |
| Berkala | rusaknya karena **aus**, umurnya bisa ditebak |
| Menurut kondisi | ada tanda yang bisa diukur sebelum rusak |
| Dirancang ulang | rusak berulang di tempat yang sama |

**Kenapa pola rusaknya penting** (Weibull, dibahas di Uji Kualitas Sistem Komputer): β = 1 berarti rusaknya acak. Barang baru sama saja peluangnya dengan yang lama, jadi menggantinya **percuma**. β > 2: aus, penggantian berkala menolong.

**Irama kerusakan**

| Sebab | Frekuensi |
|---|---|
| Tidak seimbang | 1× |
| Poros tidak lurus | 2× (dan 1×) |
| Longgar | banyak kelipatan |
| Gigi roda | jumlah gigi × putaran |
| Cincin luar bantalan (BPFO) | \`n/2·f·(1 − d/D)\` |
| Cincin dalam (BPFI) | \`n/2·f·(1 + d/D)\` |

n jumlah bola, d diameter bola, D diameter lingkarannya.

**Dua ukuran yang saling melengkapi**

- RMS (mm/s): tenaga total. ISO 20816 memberi zona A (baru) sampai D (berbahaya), menurut ukuran mesinnya
- Kurtosis: ketajaman. Gelombang sinus murni 1,5, derau acak 3. Hentakan kecil dari retakan awal bisa 5–10, saat RMS-nya baru sedikit naik

**Aturan cuplik**: minimal 2× frekuensi tertinggi, praktiknya 2,56×. Ketajaman frekuensi = 1/lama rekaman.

**Jarak P–F**: waktu dari tanda pertama terlihat sampai rusak. Periksa minimal **dua kali** dalam jarak itu. Bantalan: getaran mingguan sampai bulanan. Suhu: beberapa hari. Bunyi yang terdengar telinga: beberapa jam.

**Umur sisa**: cocokkan tren, perpanjang sampai batas, dan laporkan rentangnya. Makin dekat ke rusak, makin tepat, dan makin sedikit gunanya.

Pencuplikan dan aliasing ada di Komunikasi Data.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def kuat(x, fs, f):
    """tinggi gelombang pada frekuensi f (algoritma Goertzel)"""
    n = len(x); k = 2 * math.cos(2 * math.pi * f / fs); a = b = 0.0
    for v in x: a, b = v + k * a - b, a
    return 2 * math.sqrt(max(0, a * a + b * b - k * a * b)) / n

def kurtosis(x):
    m = sum(x) / len(x); v = sum((u - m) ** 2 for u in x) / len(x)
    return sum((u - m) ** 4 for u in x) / len(x) / v ** 2`,
      penjelasan: `
FFT menghitung **semua** frekuensi sekaligus. Kalau kamu sudah tahu irama yang dicari (1×, 2×, BPFO), Goertzel menghitung satu saja dengan dua angka ingatan. Mikrokontroler kecil pun sanggup.

\`kurtosis\` memakai pangkat empat. Satu hentakan yang lima kali lebih tinggi menyumbang 625 kali lipat. Karena itu ia peka terhadap retakan yang memukul sesekali, dan juga terhadap kabel sensor yang longgar. Periksa kabelnya dulu.

Nilai kurtosis **turun lagi** saat kerusakannya sudah parah, karena hentakannya menyatu menjadi dengung. Melihat angka yang membaik tanpa melihat RMS-nya bisa menenangkan orang di saat yang paling salah.
`
    }
  ],

  kode: {
    python: String.raw`# Irama tiap kerusakan, tanda awal, ramalan umur, kapan mengganti, dan membandingkan strategi
import math, random
random.seed(151); FS, N, fr = 2000, 4000, 25.0; g = random.gauss; bpfo, bpfi = 4 * fr * .72, 4 * fr * 1.28
def rekam(imbang=.3, miring=.1, retak=0.0, derau=.25):
    x = [imbang * math.sin(2 * math.pi * fr * k / FS) + miring * math.sin(4 * math.pi * fr * k / FS + 1) + g(0, derau) for k in range(N)]
    if retak:
        t = 0.0
        while t < N / FS - .01:
            for j in range(16): i = int(t * FS) + j; x[i] += retak * math.exp(-j / 4) * math.cos(j * 2.2) if i < N else 0
            t += 1 / bpfo * g(1, .003)
    return x
def kuat(x, f):
    k = 2 * math.cos(2 * math.pi * f / FS); a = b = 0.0
    for v in x: a, b = v + k * a - b, a
    return 2 * math.sqrt(max(0, a * a + b * b - k * a * b)) / len(x)
def ringkas(x): m = sum(x) / N; v = sum((u - m) ** 2 for u in x) / N; return math.sqrt(v), sum((u - m) ** 4 for u in x) / N / v ** 2
print(f"1) Motor 1.500 RPM: 1x = {fr:.0f} Hz, 2x = {2 * fr:.0f} Hz, BPFO = {bpfo:.0f} Hz, BPFI = {bpfi:.0f} Hz"); print(f"   {'':<22}{'1x':>6}{'2x':>6}{'BPFO':>7}{'BPFI':>7}{'RMS':>7}{'kurtosis':>10}")
for n, k in (("sehat", {}), ("koin di satu bilah", dict(imbang=1.4)), ("poros miring", dict(miring=.9)), ("retak kecil", dict(retak=1.6)), ("retak besar", dict(retak=5))): x = rekam(**k); r, q = ringkas(x); print(f"   {n:<22}{kuat(x, fr):>6.2f}{kuat(x, 2 * fr):>6.2f}{kuat(x, bpfo):>7.3f}{kuat(x, bpfi):>7.3f}{r:>7.2f}{q:>10.1f}")

b = [(h, 1.0 * math.exp(.032 * h) * math.exp(g(0, .07))) for h in range(0, 65)]; BATAS = 7.1; asli = math.log(BATAS) / .032
print(f"\n2) Getaran naik perlahan, batas {BATAS} mm/s tercapai di hari {asli:.0f}. Apa kata ramalannya?")
for h in (15, 30, 45, 60):
    X = [(t, math.log(v)) for t, v in b if t <= h]; n = len(X); mx, my = sum(t for t, _ in X) / n, sum(y for _, y in X) / n; S = sum((t - mx) ** 2 for t, _ in X); m = sum((t - mx) * (y - my) for t, y in X) / S; s = math.sqrt(sum((y - my - m * (t - mx)) ** 2 for t, y in X) / (n - 2) / S); f = lambda m: mx + (math.log(BATAS) - my) / m; print(f"   di hari {h}: rusak sekitar hari {f(m):.0f} (antara {f(m + 2 * s):.0f} dan {f(max(.002, m - 2 * s)):.0f})")

R = lambda t, beta, eta=1000: math.exp(-(t / eta) ** beta)
def biaya(T, beta, rutin=1, darurat=8): L = sum(R(t, beta) for t in range(0, T, 5)) * 5; return (rutin * R(T, beta) + darurat * (1 - R(T, beta))) / L * 1000
print("\n3) Ganti berkala Rp1 juta, rusak mendadak Rp8 juta, umur khas 1.000 jam (juta per 1.000 jam)")
for n, be in (("rusak acak (beta 1)", 1), ("aus (beta 3,5)", 3.5)): W = {T: biaya(T, be) for T in range(100, 3001, 50)}; T = min(W, key=W.get); print(f"   {n:<20} ganti tiap 200 jam {W[200]:5.1f}, tiap 500 jam {W[500]:4.1f}, tiap 3.000 jam {W[3000]:4.1f} -> terbaik " + (f"tiap {T} jam ({W[T]:.1f})" if T < 2900 else "jangan diganti sebelum rusak"))

def setahun(cara, n=3000):
    tot = mati = 0
    for _ in range(n):
        t = 0
        while t < 8760:
            u = random.weibullvariate(1000, 3.5)
            if cara == "tunggu": t += u; tot += 8; mati += 1
            elif cara == "berkala": t += min(u, 550); tot += 8 if u < 550 else 1; mati += u < 550
            else: ketahuan = random.random() < .9; t += u - (40 if ketahuan else 0); tot += 1.2 if ketahuan else 8; mati += not ketahuan
    return tot / n + (6 if cara == "kondisi" else 0), mati / n
print("\n4) Satu mesin setahun (sensor dan orangnya Rp6 juta, menangkap 90%)")
for c in ("tunggu", "berkala", "kondisi"): b_, m = setahun(c); print(f"   {c:<8} Rp{b_:4.1f} juta, berhenti mendadak {m:.1f} kali")`
  },

  output: `1) Motor 1.500 RPM: 1x = 25 Hz, 2x = 50 Hz, BPFO = 72 Hz, BPFI = 128 Hz
                             1x    2x   BPFO   BPFI    RMS  kurtosis
   sehat                   0.30  0.10  0.004  0.013   0.34       2.7
   koin di satu bilah      1.40  0.11  0.002  0.002   1.03       1.7
   poros miring            0.30  0.90  0.005  0.010   0.71       2.1
   retak kecil             0.30  0.10  0.066  0.013   0.51       5.6
   retak besar             0.30  0.10  0.205  0.010   1.25      10.0

2) Getaran naik perlahan, batas 7.1 mm/s tercapai di hari 61. Apa kata ramalannya?
   di hari 15: rusak sekitar hari 64 (antara 51 dan 88)
   di hari 30: rusak sekitar hari 62 (antara 57 dan 68)
   di hari 45: rusak sekitar hari 61 (antara 59 dan 64)
   di hari 60: rusak sekitar hari 62 (antara 60 dan 63)

3) Ganti berkala Rp1 juta, rusak mendadak Rp8 juta, umur khas 1.000 jam (juta per 1.000 jam)
   rusak acak (beta 1)  ganti tiap 200 jam  12.5, tiap 500 jam  9.5, tiap 3.000 jam  8.0 -> terbaik jangan diganti sebelum rusak
   aus (beta 3,5)       ganti tiap 200 jam   5.1, tiap 500 jam  3.2, tiap 3.000 jam  8.9 -> terbaik tiap 450 jam (3.2)

4) Satu mesin setahun (sensor dan orangnya Rp6 juta, menangkap 90%)
   tunggu   Rp82.0 juta, berhenti mendadak 10.3 kali
   berkala  Rp30.7 juta, berhenti mendadak 2.0 kali
   kondisi  Rp26.0 juta, berhenti mendadak 1.0 kali`,

  proyek: [
    {
      nama: 'Empat kali mati mendadak dan satu catatan yang hilang (laptopku, 2026)',
      isi: `Laptopku mati mendadak **empat kali** dalam beberapa minggu. Dalam bahasa halaman ini, aku menjalankan strategi "tunggu sampai rusak", tanpa pernah memilihnya.

Yang membuat pencariannya lama bukan kurangnya alat. Tidak ada **rekaman saat sehat**. Setelah masalah muncul, GPU-nya terukur 86 °C saat bermain gim. Apakah itu naik dari 78, atau memang selalu begitu sejak baru? Tidak ada yang tahu. Angka 86 baru berarti kalau ada pembandingnya.

Pelajaran pertama dari perawatan prediktif ternyata tidak butuh FFT: **rekam saat semuanya masih baik**. Sepuluh menit dengan beban yang sama, setiap bulan, di ruangan yang sama. Setahun kemudian, garis yang naik perlahan akan memberi tahu kapan debunya harus dibersihkan, jauh sebelum laptopnya mati di tengah tugas.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengganti semua bagian sesuai jadwal pabrik.', kenapa: 'Yang rusaknya acak tidak menjadi lebih aman, dan pemasangan baru membawa kesalahan baru.', benar: 'Pilih strategi menurut cara rusaknya.' },
    { salah: 'Memasang sensor di semua mesin sekaligus.', kenapa: 'Ribuan grafik yang tidak dilihat siapa pun.', benar: 'Mulai dari tiga mesin yang paling mahal berhentinya.' },
    { salah: 'Melihat RMS saja.', kenapa: 'Retakan awal tenggelam di getaran biasa.', benar: 'Tambahkan kurtosis dan irama bantalannya.' },
    { salah: 'Melaporkan "rusak dalam 23 hari".', kenapa: 'Terdengar pasti, dan salah.', benar: 'Beri rentang, dan perbarui setiap minggu.' }
  ],

  analogi: `Bayangkan **pergi ke dokter gigi**.

Menunggu sampai sakit: murah hari ini, mahal dan menyakitkan nanti. Mencabut semua gigi pada umur 40 sesuai jadwal: aman, tetapi konyol. Memeriksa dua kali setahun dan menambal lubang kecil: itulah perawatan menurut kondisi.

Dan untuk rambut yang rontok? Biarkan saja. Tidak semua hal butuh jadwal pemeriksaan.`,

  latihan: [
    'Kipas berputar 1.200 RPM dengan 5 bilah. Berapa frekuensi 1× dan frekuensi bilahnya?',
    'Bantalan dengan 9 bola, d/D = 0,25, putaran 30 Hz. Hitung BPFO dan BPFI.',
    'Kamu ingin membedakan 49 Hz dan 50 Hz. Berapa lama harus merekam? Berapa kecepatan cuplik untuk melihat sampai 1.000 Hz?',
    'Tulis pemilih strategi: dari biaya rutin, biaya darurat, dan β, tentukan apakah penggantian berkala layak dan kapan.',
    'Pabrik kecil punya 40 motor, satu teknisi, dan Rp10 juta. Susun program perawatan prediktif setahun pertamanya.'
  ],
  kunci: [
    {
      petunjuk: 'RPM dibagi 60.',
      jawab: `1× = **20 Hz**

Bilah = 5 × 20 = **100 Hz**`
    },
    {
      petunjuk: 'n/2 × f × (1 ∓ d/D).',
      jawab: `BPFO = 4,5 × 30 × 0,75 = **101 Hz**

BPFI = 4,5 × 30 × 1,25 = **169 Hz**

Keduanya bukan kelipatan bulat dari 30. Itulah yang membuat bantalan mudah dikenali.`
    },
    {
      petunjuk: 'Ketajaman = 1/lama rekaman.',
      jawab: `Minimal **1 detik**, lebih baik 2–4 detik

Cuplik: 2,56 × 1.000 = **2.560 per detik**, ditambah saringan sebelum ADC`
    },
    {
      petunjuk: 'Hitung biaya per jam untuk banyak pilihan waktu, bandingkan dengan menunggu rusak.',
      bahasa: 'python',
      kode: `import math
def R(t, b, e): return math.exp(-(t / e) ** b)
def terbaik(rutin, darurat, beta, eta):
    tunggu = darurat / (eta * math.gamma(1 + 1 / beta)); pilih = (tunggu, None); L, dt = 0.0, eta / 400
    for i in range(1, 1200):
        t = i * dt; L += (R(t - dt, beta, eta) + R(t, beta, eta)) / 2 * dt
        c = (rutin * R(t, beta, eta) + darurat * (1 - R(t, beta, eta))) / L
        if c < pilih[0]: pilih = (c, t)
    return tunggu, pilih
for n, r, d, b, e in (("sabuk konveyor", 2, 20, 4, 4000), ("papan elektronik", 3, 20, 1, 20000), ("lampu gudang", .1, .12, 5, 8000), ("bantalan pompa", 1, 15, 2.5, 9000)):
    w, (c, t) = terbaik(r, d, b, e)
    print(f"{n:<17} " + (f"ganti tiap {t:5.0f} jam ({t / e:.0%} dari umur khas), hemat {1 - c / w:.0%}" if t and 1 - c / w > .05 else "tunggu sampai rusak; siapkan cadangannya"))`,
      keluaran: `sabuk konveyor    ganti tiap  1760 jam (44% dari umur khas), hemat 72%
papan elektronik  tunggu sampai rusak; siapkan cadangannya
lampu gudang      tunggu sampai rusak; siapkan cadangannya
bantalan pompa    ganti tiap  2678 jam (30% dari umur khas), hemat 67%`,
      catatan: 'Papan elektronik dan lampu sama-sama "tunggu", dengan alasan berbeda. Yang pertama karena rusaknya acak. Yang kedua karena rusak mendadaknya hampir tidak lebih mahal daripada diganti.'
    },
    {
      petunjuk: 'Satu orang tidak bisa mengawasi 40 motor. Pilih dulu.',
      jawab: `**Bulan 1: pilih (Rp0).** Untuk setiap motor: berapa rugi per jam kalau berhenti, dan ada cadangannya? Biasanya 5–8 motor menguasai hampir seluruh kerugian. Sisanya: tunggu sampai rusak, dan beli **satu motor cadangan** per ukuran.

**Bulan 1–2: rekam saat sehat (Rp3 juta).** Sensor getaran genggam atau ADXL355 dengan mikrokontroler. Tempelkan pelat kecil di setiap titik ukur, supaya letaknya selalu sama. Ditambah termometer inframerah.

**Setiap minggu, 40 menit**: 8 motor × 2 titik. Catat RMS, kurtosis, suhu. Teknisinya menulis satu kalimat dengan telinganya sendiri.

**Aturan sederhana**: naik dua kali dari rekaman sehat = periksa minggu ini. Naik empat kali = jadwalkan ganti. Tidak perlu model pembelajaran mesin. Dengan 8 motor dan setahun data, kerusakannya mungkin hanya 2–3 kali, terlalu sedikit untuk melatih apa pun.

**Yang paling murah dan paling berguna (Rp2 juta)**: pelumas yang benar dan kunci momen. Sebagian besar bantalan rusak karena kurang atau **kelebihan** gemuk, debu, dan pemasangan yang miring.

**Akhir tahun**: hitung berapa jam berhenti mendadak dibanding tahun lalu. Sisa uangnya untuk sensor tetap di dua motor terpenting, kalau terbukti menolong.`
    }
  ]
});
