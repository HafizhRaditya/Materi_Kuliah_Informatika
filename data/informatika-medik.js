/* ============================================================
   informatika-medik.js — materi Informatika Medik
   (IF21A02, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari deskripsi resmi di
   dokumen Kurikulum 2021 (rekam medik, pengodean, pertukaran
   data baku, pendukung keputusan, telemedicine), silabus
   sejenis dari kampus lain, dan rujukan:

     - Shortliffe & Cimino, Biomedical Informatics
     - Permenkes 24/2022 tentang Rekam Medis
     - Dokumentasi FHIR SATUSEHAT Kementerian Kesehatan
     - Pan & Tompkins (1985), pendeteksi QRS
     - Royal College of Physicians, NEWS2 (2017)

   Permenkes 82/2013 (SIMRS) yang masih dikutip banyak silabus
   sudah dicabut oleh Permenkes 6/2026.

   Catatan ini membahas KOMPUTASINYA, BUKAN nasihat medis.
   Aturan obat, ambang, dan skor di contoh disederhanakan dan
   tidak boleh dipakai pada pasien. Untuk keluhan kesehatan,
   hubungi tenaga kesehatan.

   Bayes, sistem pakar, segmentasi citra, dan UU PDP sudah ada
   di mata kuliahnya masing-masing; di sini tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, memakai pasien BUATAN, dan isi `output` disalin
   dari hasil eksekusinya. Percobaan di "Dari Proyekku"
   dijalankan ulang untuk catatan ini memakai aturan atau data
   dari tugas kuliah; percobaan itu bukan bagian dari tugas
   aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Bioinformatika & Model Penyebaran Penyakit
   - SIMRS, PACS, Klaim & Perangkat Medis
   ============================================================ */

TOPICS.push({
  id: 'med-rekam-medis',
  judul: 'Rekam Medis Elektronik & Kode Diagnosis',
  kategori: 'med',
  tag: ['rekam medis elektronik', 'rme', 'icd-10', 'snomed', 'hak akses', 'jejak audit', 'identitas pasien'],
  ringkas: 'Catatan perjalanan kesehatan seseorang: tidak pernah ditimpa, setiap pembacanya tercatat, dan diagnosisnya ditulis dengan kode baku.',

  fungsi: `**Menyimpan riwayat kesehatan yang bisa dipercaya bertahun-tahun kemudian oleh orang yang belum pernah bertemu pasiennya.**

Terpakai di:

- **Rumah sakit, puskesmas, klinik, apotek** — wajib menurut Permenkes 24/2022
- **Klaim asuransi** — dihitung dari kode diagnosis
- **Statistik penyakit** — berapa kasus dengue bulan ini?
- **Sengketa** — apa yang diketahui, kapan, oleh siapa`,

  feynman: {
    inti: `Bayangkan buku harian yang ditulis bergantian oleh dua puluh orang tentang satu orang, dan **nyawanya bergantung pada isinya**. Aturan apa yang kamu buat?

Tidak boleh merobek halaman. Kalau salah, coret supaya tulisan lamanya masih terbaca, lalu tulis yang benar beserta nama dan jamnya. Siapa pun yang membuka buku itu menulis namanya di sampul.

Dan satu lagi: semua orang harus menyebut penyakit dengan nama yang sama, supaya nanti bisa dihitung. Tiga aturan itu adalah rekam medis elektronik.`,
    istilah: [
      { awam: 'catatan kesehatan yang dikelola fasilitasnya', teknis: 'rekam medis elektronik (RME)' },
      { awam: 'kode penyakit yang dipakai sedunia', teknis: 'ICD-10' },
      { awam: 'kamus istilah klinis yang lebih rinci', teknis: 'SNOMED CT' },
      { awam: 'kode untuk pemeriksaan laboratorium', teknis: 'LOINC' },
      { awam: 'membuka data di luar izin saat gawat, dengan alasan', teknis: 'break-glass' }
    ],
    uji: [
      'Kenapa koreksi tidak boleh menimpa catatan lama?',
      'Kenapa dokter pun tidak boleh membuka semua pasien?',
      'Kenapa mencari kata "dengue" melewatkan sebagian kasus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang tabel rekam medis yang tidak bisa dihapus diam-diam, aturan aksesnya, dan kode diagnosisnya.',
    alat: ['OpenMRS', 'SIMRS Khanza', 'Python'],
    langkah: [
      { judul: 'Pastikan orangnya',
        isi: `Dua pengenal, lalu nomor rekam medis.` },
      { judul: 'Tambah, jangan timpa',
        isi: `Koreksi adalah catatan baru yang menunjuk ke yang lama.` },
      { judul: 'Batasi menurut hubungan perawatan',
        isi: `Bukan hanya menurut jabatan.` },
      { judul: 'Catat setiap pembacaan',
        isi: `Termasuk yang ditolak.` },
      { judul: 'Pakai kode',
        isi: `Teks bebas tetap ada, kode mendampinginya.` }
    ],
    cek: [
      'Tidak ada perintah hapus untuk catatan klinis',
      'Membaca pun tercatat',
      'Akses darurat ada, dengan alasan dan peninjauan',
      'Diagnosis punya kode'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — suhu 83,5 derajat yang dikoreksi tanpa dihapus',

  konsep: `
**Koreksi**

Catatan lama tetap ada karena keputusan mungkin sudah dibuat berdasarkan catatan itu. Kalau suhu 83,5 dihapus, tidak ada yang bisa menjelaskan kenapa perawat panik pukul 08.05.

**Siapa boleh membaca**

| Aturan | Contoh |
|---|---|
| menurut peran | administrasi hanya melihat identitas |
| menurut hubungan perawatan | dokter hanya melihat pasien yang ia rawat |
| darurat | boleh dibuka, alasannya dicatat dan ditinjau |

Menutup akses sama sekali berbahaya, karena pasien tidak sadar di IGD perlu dibaca riwayatnya. Karena itu pintunya tidak dikunci mati, tetapi dipasangi alarm.

**Kode diagnosis**

SATUSEHAT memakai **ICD-10 edisi 2010**. Di edisi itu A90 adalah demam dengue dan A91 demam berdarah dengue. ICD-10 versi WHO yang lebih baru memindahkannya ke A97. Jadi kode selalu harus disertai **versinya**.

ICD-11 sudah berlaku di tingkat WHO sejak 2022, tetapi negara boleh tetap memakai ICD-10. Untuk Indonesia, aku tidak menemukan jadwal resmi perpindahannya.

**Identitas**

Nama dan tanggal lahir pun bisa kembar. Dua rekam medis yang tertukar lebih berbahaya daripada dua rekam medis yang terpisah. Cara mencari kembaran ada di topik Data Pelanggan pada CRM.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`usang = {c["ganti"] for c in CATATAN}
return [c for c in CATATAN if c["pasien"] == pasien
        and c["id"] not in usang]`,
      penjelasan: `
**Bagian 1**: yang tampil hanya suhu 38,5, tetapi yang tersimpan empat catatan, termasuk 83,5. Pembaca melihat yang benar, pemeriksa melihat semuanya.

**Bagian 2**: dr_c ditolak, lalu masuk dengan alasan darurat. Petugas administrasi tetap ditolak.

**Bagian 3**: dr_c muncul dua kali di daftar tinjauan. Itu **bukan tuduhan**; salah satunya memang darurat. Daftar itu hanya menunjukkan apa yang perlu ditanyakan.

**Bagian 4**: mencari kata "dengue" menemukan 3 dari 5. Kode menemukan semuanya, termasuk yang ditulis "DBD".
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Rekam medis elektronik: tidak ada yang
# dihapus, dan setiap pembaca tercatat.
# ============================================
from collections import Counter

CATATAN, LOG = [], []
RAWAT = {("dr_a", "P1"), ("ns_b", "P1"), ("dr_a", "P2")}
BOLEH = {"dokter": {"baca"}, "perawat": {"baca"}, "admin": {"identitas"}}
PERAN = {"dr_a": "dokter", "ns_b": "perawat", "dr_c": "dokter",
         "adm": "admin"}


def tulis(oleh, pasien, jam, jenis, isi, ganti=None):
    CATATAN.append(dict(id=len(CATATAN) + 1, oleh=oleh, pasien=pasien,
                        jam=jam, jenis=jenis, isi=isi, ganti=ganti))
    return len(CATATAN)


def baca(oleh, pasien, darurat=None):
    izin = ("baca" in BOLEH[PERAN[oleh]]
            and ((oleh, pasien) in RAWAT or darurat))
    LOG.append((oleh, pasien, "boleh" if izin else "DITOLAK",
                darurat or ""))
    if not izin:
        return None
    usang = {c["ganti"] for c in CATATAN}
    return [c for c in CATATAN if c["pasien"] == pasien
            and c["id"] not in usang]


print("1) Koreksi menambah, bukan menimpa")
tulis("ns_b", "P1", "08.00", "alergi", "tidak ada")
s = tulis("ns_b", "P1", "08.05", "suhu", "83,5")
tulis("ns_b", "P1", "08.20", "suhu", "38,5", ganti=s)
tulis("dr_a", "P1", "08.30", "diagnosis", "A90 demam dengue")
for c in baca("dr_a", "P1"):
    print("  ", c["jam"], c["jenis"], "=", c["isi"])
print("   tersimpan semuanya:", len(CATATAN), "| yang dikoreksi:",
      [c["isi"] for c in CATATAN if c["id"] == s])

print("\n2) Siapa boleh membuka?")
baca("dr_c", "P1")
baca("dr_c", "P1", darurat="pasien tidak sadar di IGD")
baca("adm", "P1")
for x in LOG[1:]:
    print("  ", *x)

print("\n3) Memeriksa log: siapa membaca tanpa merawat?")
for o, n in Counter(o for o, p, h, _ in LOG
                    if (o, p) not in RAWAT).items():
    print(f"   {o}: {n} kali, perlu ditinjau")

print("\n4) Teks bebas lawan kode")
D = ["demam dengue", "DBD", "dengue fever", "Demam Berdarah", "dengue",
     "febris", "tifoid", "typhoid", "demam tifoid"]
K = {"demam dengue": "A90", "dengue fever": "A90", "dengue": "A90",
     "DBD": "A91", "Demam Berdarah": "A91", "febris": "R50.9",
     "tifoid": "A01.0", "typhoid": "A01.0", "demam tifoid": "A01.0"}
print("   mencari kata 'dengue':", sum("dengue" in d for d in D))
print("   menurut kode         :", dict(Counter(K[d] for d in D)))
print("   A90 dan A91 bersama  :",
      sum(K[d] in ("A90", "A91") for d in D))

print("\n5) Salah pasien: dua pengenal lebih aman")
PAS = [("Siti Aminah", "1990-02-11", "RM01"),
       ("Siti Aminah", "1988-07-30", "RM02"),
       ("Siti Aminah", "1990-02-11", "RM03"), ("Budi", "1990-02-11", "RM04")]
for nama, f in (("nama", lambda p: p[0]), ("nama + tgl lahir",
                                           lambda p: p[:2]),
                ("nomor rekam medis", lambda p: p[2])):
    n = Counter(map(f, PAS))
    print(f"   {nama:<18}: {sum(v for v in n.values() if v > 1)} orang"
          " masih bisa tertukar")`
  },

  output: `1) Koreksi menambah, bukan menimpa
   08.00 alergi = tidak ada
   08.20 suhu = 38,5
   08.30 diagnosis = A90 demam dengue
   tersimpan semuanya: 4 | yang dikoreksi: ['83,5']

2) Siapa boleh membuka?
   dr_c P1 DITOLAK 
   dr_c P1 boleh pasien tidak sadar di IGD
   adm P1 DITOLAK 

3) Memeriksa log: siapa membaca tanpa merawat?
   dr_c: 2 kali, perlu ditinjau
   adm: 1 kali, perlu ditinjau

4) Teks bebas lawan kode
   mencari kata 'dengue': 3
   menurut kode         : {'A90': 3, 'A91': 2, 'R50.9': 1, 'A01.0': 3}
   A90 dan A91 bersama  : 5

5) Salah pasien: dua pengenal lebih aman
   nama              : 3 orang masih bisa tertukar
   nama + tgl lahir  : 2 orang masih bisa tertukar
   nomor rekam medis : 0 orang masih bisa tertukar`,

  proyek: [
    {
      nama: 'Rekam medis yang ikut terhapus bersama akunnya (sistem klinik, Pemrograman Web II)',
      isi: `Sistem klinik yang kubuat di Pemrograman Web II punya admin, dokter, pasien, antrean, dan rekam medis. Di catatan Laravel sudah kutulis satu temuan: skemanya memakai \`ON DELETE CASCADE\` berantai, dari akun ke pasien, ke janji temu, ke rekam medis. **Menghapus satu akun menghapus seluruh riwayat kesehatannya.**

Dengan kacamata topik ini, kesalahannya lebih jelas. Aku memperlakukan rekam medis sebagai **milik akun**. Padahal akun hanya cara masuk, sedangkan rekam medis adalah dokumen fasilitas kesehatan yang wajib disimpan; Permenkes 24/2022 menetapkan paling singkat 25 tahun sejak kunjungan terakhir.

Rancangan yang akan kubuat sekarang:

- Akun bisa **dinonaktifkan**, tidak dihapus
- Kunci asing ke rekam medis memakai \`RESTRICT\`
- Koreksi berupa baris baru dengan kolom \`menggantikan\`
- Tabel \`akses\`: siapa, pasien siapa, kapan, dan alasannya`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai `UPDATE` untuk mengoreksi',
      kenapa: 'Riwayat keputusannya hilang.',
      benar: 'Tambah baris yang menunjuk ke baris lama.'
    },
    {
      salah: 'Semua dokter boleh membuka semua pasien',
      kenapa: 'Rasa ingin tahu cukup untuk melanggar privasi.',
      benar: 'Batasi menurut hubungan perawatan.'
    },
    {
      salah: 'Hanya mencatat perubahan',
      kenapa: 'Kebocoran biasanya terjadi lewat membaca.',
      benar: 'Catat juga pembacaan.'
    },
    {
      salah: 'Menyimpan kode tanpa versinya',
      kenapa: 'Arti kode bisa pindah di edisi berikutnya.',
      benar: 'Simpan sistem kode dan edisinya.'
    }
  ],

  analogi: `Buku catatan kapal. Nakhoda tidak pernah menghapus satu baris pun, bahkan yang keliru. Kalau kapal karam, justru baris yang keliru itulah yang menjelaskan sebabnya.`,

  latihan: [
    'Tulis skema tabel catatan yang tidak punya perintah hapus.',
    'Tambahkan peran "apoteker" yang hanya boleh membaca alergi dan resep.',
    'Cari kode ICD-10 untuk lima penyakit yang pernah kamu dengar.',
    'Buat kueri yang menampilkan pembacaan darurat minggu ini.'
  ],
  kunci: [
    {
      petunjuk: 'Tabelnya hanya boleh bertambah. Koreksi adalah baris baru yang menunjuk ke baris lama, dan larangannya dipasang di basis data.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None); db.executescript("""PRAGMA foreign_keys = ON;
CREATE TABLE catatan(id INTEGER PRIMARY KEY, pasien TEXT NOT NULL, jenis TEXT NOT NULL, isi TEXT NOT NULL, oleh TEXT NOT NULL, waktu TEXT NOT NULL DEFAULT '2027-03-04 08:00', mengganti INT UNIQUE REFERENCES catatan, alasan TEXT, CHECK(mengganti IS NULL OR COALESCE(length(alasan), 0) > 4));
CREATE TRIGGER a BEFORE DELETE ON catatan BEGIN SELECT RAISE(ABORT, 'catatan tidak boleh dihapus'); END;
CREATE TRIGGER b BEFORE UPDATE ON catatan BEGIN SELECT RAISE(ABORT, 'catatan tidak boleh diubah, buat koreksi'); END;
CREATE TRIGGER c BEFORE INSERT ON catatan WHEN NEW.mengganti IS NOT NULL AND NOT EXISTS(SELECT 1 FROM catatan WHERE id = NEW.mengganti AND pasien = NEW.pasien AND jenis = NEW.jenis) BEGIN SELECT RAISE(ABORT, 'koreksi harus untuk pasien dan jenis yang sama'); END;
CREATE VIEW berlaku AS SELECT * FROM catatan c WHERE NOT EXISTS(SELECT 1 FROM catatan k WHERE k.mengganti = c.id);
INSERT INTO catatan(pasien, jenis, isi, oleh) VALUES('P1','suhu','83,5','ns_b'), ('P2','suhu','36,8','ns_b');""")
for ket, q in (("hapus", "DELETE FROM catatan WHERE id = 1"), ("timpa", "UPDATE catatan SET isi = '38,5' WHERE id = 1"), ("koreksi tanpa alasan", "INSERT INTO catatan(pasien,jenis,isi,oleh,mengganti) VALUES('P1','suhu','38,5','ns_b',1)"), ("koreksi ke pasien lain", "INSERT INTO catatan(pasien,jenis,isi,oleh,mengganti,alasan) VALUES('P1','suhu','38,5','ns_b',2,'salah ketik')"), ("koreksi yang benar", "INSERT INTO catatan(pasien,jenis,isi,oleh,mengganti,alasan) VALUES('P1','suhu','38,5','ns_b',1,'angka tertukar')")):
    try: db.execute(q); print(f"{ket:<23} diterima")
    except sqlite3.IntegrityError as e: print(f"{ket:<23} ditolak: {e}")
print("yang berlaku:", db.execute("SELECT pasien, isi FROM berlaku ORDER BY pasien").fetchall(), "| tersimpan", db.execute("SELECT COUNT(*) FROM catatan").fetchone()[0], "baris")`,
      keluaran: `hapus                   ditolak: catatan tidak boleh dihapus
timpa                   ditolak: catatan tidak boleh diubah, buat koreksi
koreksi tanpa alasan    ditolak: CHECK constraint failed: mengganti IS NULL OR COALESCE(length(alasan), 0) > 4
koreksi ke pasien lain  ditolak: koreksi harus untuk pasien dan jenis yang sama
koreksi yang benar      diterima
yang berlaku: [('P1', '38,5'), ('P2', '36,8')] | tersimpan 3 baris`,
      catatan: `**\`mengganti\` diberi \`UNIQUE\`** supaya satu catatan hanya punya satu pengganti. Kalau koreksinya salah lagi, koreksilah koreksinya. Dengan begitu selalu ada tepat satu yang berlaku.

**\`COALESCE\` di dalam \`CHECK\` itu penting.** Tanpanya, alasan yang kosong (\`NULL\`) lolos, karena \`CHECK\` hanya menolak yang hasilnya **salah**, bukan yang hasilnya "tidak diketahui".

**Akun yang dipakai aplikasi** sebaiknya memang tidak diberi hak \`DELETE\` dan \`UPDATE\`. Pemicu adalah lapisan kedua.

**Bagaimana kalau pasiennya meminta datanya dihapus?** Rekam medis punya masa simpan yang diatur, jadi permintaan itu tidak selalu bisa dipenuhi. Yang bisa dilakukan adalah membatasi siapa yang boleh membukanya.`
    },
    {
      petunjuk: 'Izinnya sekarang bukan hanya "boleh membaca", tetapi "boleh membaca jenis catatan apa".',
      bahasa: 'python',
      kode: `CATATAN = [("P1", "alergi", "penisilin"), ("P1", "resep", "parasetamol 3x1"), ("P1", "diagnosis", "A90"), ("P1", "catatan dokter", "keluhan pribadi"), ("P2", "resep", "omeprazol 1x1")]
BOLEH = {"dokter": None, "perawat": None, "apoteker": {"alergi", "resep"}, "admin": set()}      # None = semua jenis
PERAN = {"dr_a": "dokter", "apt_d": "apoteker", "adm": "admin"}; RAWAT = {("dr_a", "P1")}; RESEP_MASUK = {"P1"}; LOG = []
def baca(oleh, pasien):
    p = PERAN[oleh]; terkait = (oleh, pasien) in RAWAT or (p == "apoteker" and pasien in RESEP_MASUK); H = [(j, i) for q, j, i in CATATAN if q == pasien and terkait and (BOLEH[p] is None or j in BOLEH[p])]
    LOG.append((oleh, pasien, [j for j, _ in H] or "DITOLAK")); return H
for o, p in (("dr_a", "P1"), ("apt_d", "P1"), ("apt_d", "P2"), ("adm", "P1")): baca(o, p); print(*LOG[-1])`,
      keluaran: `dr_a P1 ['alergi', 'resep', 'diagnosis', 'catatan dokter']
apt_d P1 ['alergi', 'resep']
apt_d P2 DITOLAK
adm P1 DITOLAK`,
      catatan: `**Apoteker melihat alergi dan resep P1, tetapi tidak diagnosisnya.** Untuk P2 ia ditolak, karena belum ada resep P2 yang masuk ke apoteknya.

**Kenapa alergi termasuk?** Karena apoteker adalah pemeriksa terakhir sebelum obatnya sampai ke tangan pasien.

**Saring di server, bukan di layar.** Kalau semua datanya dikirim lalu disembunyikan, siapa pun bisa melihatnya lewat alat pengembang di peramban.

**Kadang apoteker memang perlu tahu diagnosisnya,** misalnya untuk memeriksa dosis. Itu keputusan yang harus dibicarakan dengan mereka, bukan ditebak programmer.`
    },
    {
      petunjuk: 'Cari di situs ICD-10 milik WHO, atau di daftar referensi SATUSEHAT. Perhatikan angka di belakang titik.',
      jawab: `| Penyakit | Kode | Catatan |
|---|---|---|
| tekanan darah tinggi (primer) | I10 | |
| diabetes tipe 2 | E11 | angka di belakang titik menyebut komplikasinya |
| asma | J45 | |
| tifus (demam tifoid) | A01.0 | berbeda dari tifus karena kutu, yang di A75 |
| campak | B05 | |

**Yang bisa dipelajari dari mencarinya:**

- **Hurufnya bermakna.** A dan B untuk infeksi, E untuk hormon dan metabolisme, I untuk jantung dan pembuluh, J untuk pernapasan
- **Nama sehari-hari sering menipu.** "Tifus" yang dimaksud orang Indonesia hampir selalu demam tifoid. "Maag" bisa berarti K29 (radang lambung) atau K30 (gangguan cerna)
- **Tidak semua yang dicatat adalah penyakit.** Huruf R untuk gejala yang sebabnya belum diketahui, dan Z untuk kunjungan seperti kontrol dan imunisasi

**Catat edisinya bersama kodenya.** Dan jangan memakai tabel ini untuk mendiagnosis diri sendiri. Kode adalah bahasa untuk mencatat, bukan untuk memutuskan.`
    },
    {
      petunjuk: 'Saring dua hal: alasan daruratnya terisi, dan waktunya di dalam tujuh hari terakhir. Tampilkan juga yang belum ditinjau.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:"); db.executescript("""CREATE TABLE log(waktu TEXT, oleh TEXT, pasien TEXT, darurat TEXT, ditinjau_oleh TEXT);
INSERT INTO log VALUES('2027-03-01 09:00','dr_a','P1',NULL,NULL),('2027-02-20 02:10','dr_c','P5','tidak sadar','kepala_igd'),('2027-03-02 23:40','dr_c','P1','tidak sadar di IGD','kepala_igd'),('2027-03-03 10:05','dr_e','P7','perlu cepat',NULL),('2027-03-03 10:06','dr_e','P8','perlu cepat',NULL),('2027-03-04 11:30','dr_e','P9','perlu cepat',NULL);""")
hari = "2027-03-05"; print("sejak", db.execute("SELECT date(?, '-6 days')", (hari,)).fetchone()[0])
for b in db.execute("SELECT waktu, oleh, pasien, darurat, COALESCE(ditinjau_oleh, 'BELUM DITINJAU') FROM log WHERE darurat IS NOT NULL AND waktu >= date(?, '-6 days') AND waktu < date(?, '+1 day') ORDER BY ditinjau_oleh IS NOT NULL, waktu", (hari, hari)): print("  ", *b, sep=" | ")
print("berkali-kali:", db.execute("SELECT oleh, COUNT(*), COUNT(DISTINCT pasien) FROM log WHERE darurat IS NOT NULL AND waktu >= date(?, '-6 days') GROUP BY oleh HAVING COUNT(*) >= 3", (hari,)).fetchall())`,
      keluaran: `sejak 2027-02-27
   | 2027-03-03 10:05 | dr_e | P7 | perlu cepat | BELUM DITINJAU
   | 2027-03-03 10:06 | dr_e | P8 | perlu cepat | BELUM DITINJAU
   | 2027-03-04 11:30 | dr_e | P9 | perlu cepat | BELUM DITINJAU
   | 2027-03-02 23:40 | dr_c | P1 | tidak sadar di IGD | kepala_igd
berkali-kali: [('dr_e', 3, 3)]`,
      catatan: `**Yang belum ditinjau ditaruh paling atas.** Laporan yang panjang hanya berguna kalau barisnya yang penting terlihat lebih dulu.

**Dokter E patut ditanya.** Tiga pasien berbeda dalam dua hari, siang hari, dengan alasan yang sama persis dan tidak jelas. Mungkin ia baru pindah dan belum didaftarkan sebagai dokter yang merawat mereka. Mungkin bukan.

**\`waktu < besok\`, bukan \`waktu <= hari ini\`.** Kolomnya berisi jam, jadi "2027-03-05 14:00" lebih besar daripada "2027-03-05".

**Kirim laporan ini kepada orang yang bukan dokter itu sendiri.** Dan beri tahu semua orang bahwa laporannya ada. Mengetahuinya saja sudah mencegah sebagian besar penyalahgunaan.`
    }
  ]
});

TOPICS.push({
  id: 'med-interoperabilitas',
  judul: 'Pertukaran Data: FHIR & SATUSEHAT',
  kategori: 'med',
  tag: ['fhir', 'hl7', 'satusehat', 'interoperabilitas', 'loinc', 'konversi satuan', 'pertukaran data'],
  ringkas: 'Dua rumah sakit bisa saling mengerti kalau bentuk datanya, kodenya, satuannya, dan rujukannya sama. FHIR menyamakan bentuknya.',

  fungsi: `**Memindahkan data kesehatan antarsistem tanpa mengubah artinya.**

Terpakai di:

- **SATUSEHAT** — fasilitas kesehatan mengirim data dengan format FHIR
- **Rujukan pasien** — hasil lab ikut berpindah
- **Aplikasi kesehatan di ponsel** — mengambil data dari rumah sakit
- **Penelitian** — menggabungkan data banyak tempat`,

  feynman: {
    inti: `Temanmu di luar negeri berkata, "Hari ini 80 derajat, enak sekali." Kamu ngeri. Baginya 80 Fahrenheit, sekitar 27 Celsius.

Angkanya terkirim dengan sempurna. **Artinya** yang tidak sampai.

Mengirim data kesehatan punya bahaya yang sama. Gula darah 6,1 dan 110 bisa berarti hal yang persis sama, tergantung satuannya. Jadi yang harus disepakati bukan hanya cara mengirim, melainkan apa arti setiap angka.`,
    istilah: [
      { awam: 'standar bentuk data kesehatan lewat web', teknis: 'HL7 FHIR' },
      { awam: 'satu jenis benda data, seperti Patient atau Observation', teknis: 'resource' },
      { awam: 'tunjukan dari satu data ke data lain', teknis: 'reference' },
      { awam: 'sistem kode tiap istilah', teknis: 'coding system' },
      { awam: 'data dipahami sama di kedua sisi', teknis: 'interoperabilitas semantik' }
    ],
    uji: [
      'Kenapa JSON yang sah belum tentu benar isinya?',
      'Kenapa satuan harus ikut dikirim?',
      'Kenapa satu standar lebih hemat daripada sambungan satu per satu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memetakan data lokal ke resource FHIR, mengubah satuan, dan memeriksa rujukannya sebelum dikirim.',
    alat: ['Dokumentasi FHIR di hl7.org', 'Lingkungan uji SATUSEHAT', 'Server HAPI FHIR', 'Python'],
    langkah: [
      { judul: 'Petakan kodenya',
        isi: `Nama lokal ke LOINC, ICD-10, atau SNOMED CT.` },
      { judul: 'Samakan satuannya',
        isi: `Ubah angkanya, jangan hanya labelnya.` },
      { judul: 'Kirim yang dirujuk dulu',
        isi: `Organisasi, lokasi, petugas, dan pasien.` },
      { judul: 'Periksa isinya',
        isi: `Kolom wajib, rujukan, dan kisaran masuk akal.` },
      { judul: 'Simpan yang ditolak',
        isi: `Beserta alasannya, untuk diperbaiki.` }
    ],
    cek: [
      'Setiap angka punya satuan',
      'Setiap kode punya nama sistemnya',
      'Semua rujukan menunjuk data yang ada',
      'Nilai mustahil ditolak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — gula darah 110 mmol/L yang lolos sebagai JSON',

  konsep: `
**Empat lapis kesepakatan**

| Lapis | Pertanyaan | Contoh gagal |
|---|---|---|
| teknis | bisa terhubung? | jaringan putus |
| bentuk | kolomnya di mana? | \`no_rm\` lawan \`mrn\` |
| arti | kode dan satuannya apa? | GDS lawan Glucose |
| organisasi | siapa boleh, untuk apa? | tidak ada persetujuan |

**FHIR**

Data dipecah menjadi resource: Patient, Encounter (kunjungan), Condition (diagnosis), Observation (hasil ukur), Medication, dan lain-lain. Setiap resource punya alamat, dan resource saling menunjuk. Bentuknya JSON atau XML lewat HTTP biasa, jadi programmer web cepat akrab.

**SATUSEHAT**

Platform Kementerian Kesehatan memakai FHIR. Organization, Location, Practitioner, dan Patient harus ada dulu, baru kunjungan dan isinya bisa dikirim. Diagnosis memakai ICD-10. Sejak 2026, klaim JKN mulai dikaitkan dengan rekam medis yang tersambung ke SATUSEHAT; jadwal pastinya perlu dilihat di pengumuman resmi.

**Kode dan satuan saling terkait**

LOINC sebenarnya membedakan glukosa yang diukur sebagai massa dan sebagai molar. Contoh di sini menyederhanakannya: semua diubah ke satu satuan lebih dulu, lalu memakai satu kode.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`k = KODE[nama]
v = nilai * UBAH.get((k, satuan), 1)
"code": {"coding": [{"system": "http://loinc.org", "code": k}]}`,
      penjelasan: `
**Bagian 1**: 6,1 mmol/L menjadi 109,9 mg/dL. Hemoglobin 8,2 mmol/L dan 13,2 g/dL ternyata hasil yang sama. Baris b2 menjadi 1.981,8: angka aslinya 110 tetapi satuannya tertulis mmol/L.

**Bagian 2**: b2 ditangkap oleh pemeriksaan kisaran. Bentuknya benar, kodenya benar, dan isinya mustahil. b9 ditolak karena statusnya tidak ada dan pasiennya tidak dikenal.

**Bagian 3**: tanpa konversi, grafiknya 180, lalu 6,1, lalu 110. Dokter akan mengira gula darahnya anjlok ke tingkat yang mematikan.

**Bagian 4**: 100 rumah sakit yang saling menyambung butuh 4.950 sambungan; lewat satu standar, 100.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dua rumah sakit, satu pasien: menyamakan
# bentuk, kode, satuan, dan rujukan datanya.
# ============================================
import json

print("1) Data yang sama, dua cara menulis")
RS_A = {"no_rm": "A-17", "lab": [("GDS", 180, "mg/dL"), ("HB", 13.2, "g/dL")]}
RS_B = {"mrn": "7781", "results": [("Glucose", 6.1, "mmol/L"),
                                   ("Hemoglobin", 8.2, "mmol/L"),
                                   ("Glucose", 110, "mmol/L")]}
KODE = {"GDS": "2345-7", "Glucose": "2345-7",      # kode LOINC
        "HB": "718-7", "Hemoglobin": "718-7"}
NAMA = {"2345-7": "Glukosa", "718-7": "Hemoglobin"}
UBAH = {("2345-7", "mmol/L"): 18.016, ("718-7", "mmol/L"): 1.6114}
SATUAN = {"2345-7": "mg/dL", "718-7": "g/dL"}
WAJAR = {"2345-7": (10, 1500), "718-7": (2, 25)}


def observasi(nomor, pasien, nama, nilai, satuan):
    """Bentuk sederhana dari sumber daya Observation di FHIR."""
    k = KODE[nama]
    v = nilai * UBAH.get((k, satuan), 1)
    return {"resourceType": "Observation", "id": nomor, "status": "final",
            "code": {"coding": [{"system": "http://loinc.org", "code": k,
                                 "display": NAMA[k]}]},
            "subject": {"reference": f"Patient/{pasien}"},
            "valueQuantity": {"value": round(v, 1), "unit": SATUAN[k]}}


B = [{"resourceType": "Patient", "id": "ihs-1", "identifier": [
    {"system": "rs-a", "value": "A-17"}, {"system": "rs-b", "value": "7781"}]}]
for asal, L in (("a", RS_A["lab"]), ("b", RS_B["results"])):
    B += [observasi(f"{asal}{i}", "ihs-1", *x) for i, x in enumerate(L)]
for o in B[1:]:
    q = o["valueQuantity"]
    print(f"   {o['id']} {o['code']['coding'][0]['display']:<11}"
          f"{q['value']:7} {q['unit']}")

print("\n2) Pemeriksaan sebelum dikirim")
B.append({"resourceType": "Observation", "id": "b9",
          "code": {"coding": [{"code": "2345-7"}]},
          "subject": {"reference": "Patient/ihs-9"},
          "valueQuantity": {"value": 95, "unit": "mg/dL"}})
ada = {f"{x['resourceType']}/{x['id']}" for x in B}


def periksa(o):
    G = []
    if "status" not in o:
        G.append("status wajib")
    if o["subject"]["reference"] not in ada:
        G.append("pasien tidak ada di paket")
    k, v = o["code"]["coding"][0]["code"], o["valueQuantity"]["value"]
    if not WAJAR[k][0] <= v <= WAJAR[k][1]:
        G.append(f"nilai {v} di luar yang masuk akal")
    return G


for o in B:
    if o["resourceType"] == "Observation" and periksa(o):
        print(f"   {o['id']}: {'; '.join(periksa(o))}")

print("\n3) Kalau satuannya tidak diperiksa")
print("   grafik gula darah tanpa konversi:",
      [x[1] for x in RS_A["lab"] + RS_B["results"] if KODE[x[0]] == "2345-7"])
print("   dengan konversi                 :",
      [o["valueQuantity"]["value"] for o in B[1:]
       if o["code"]["coding"][0]["code"] == "2345-7" and not periksa(o)])

print("\n4) Banyak sambungan")
for n in (3, 10, 100):
    print(f"   {n:3} rumah sakit: saling menyambung {n * (n - 1) // 2:4},"
          f" lewat satu standar {n}")

print("\n5) Ukuran pesan")
o = B[1]
teks = json.dumps(o, separators=(",", ":"))
print(f"   satu hasil lab {len(teks)} byte;"
      f" isinya sendiri '{o['valueQuantity']['value']}'")`
  },

  output: `1) Data yang sama, dua cara menulis
   a0 Glukosa        180 mg/dL
   a1 Hemoglobin    13.2 g/dL
   b0 Glukosa      109.9 mg/dL
   b1 Hemoglobin    13.2 g/dL
   b2 Glukosa     1981.8 mg/dL

2) Pemeriksaan sebelum dikirim
   b2: nilai 1981.8 di luar yang masuk akal
   b9: status wajib; pasien tidak ada di paket

3) Kalau satuannya tidak diperiksa
   grafik gula darah tanpa konversi: [180, 6.1, 110]
   dengan konversi                 : [180, 109.9]

4) Banyak sambungan
     3 rumah sakit: saling menyambung    3, lewat satu standar 3
    10 rumah sakit: saling menyambung   45, lewat satu standar 10
   100 rumah sakit: saling menyambung 4950, lewat satu standar 100

5) Ukuran pesan
   satu hasil lab 228 byte; isinya sendiri '180'`,

  proyek: [
    {
      nama: 'Data obat yang hanya dimengerti aplikasiku (tugas stok apotek, Pemrograman Mobile)',
      isi: `Aplikasi stok apotek buatanku menyimpan setiap obat sebagai kode, nama, jenis, harga, stok, dan kedaluwarsa. Untuk catatan ini kucoba membayangkan mengirimnya ke sistem lain:

| Yang kupunya | Yang dibutuhkan penerima | Masalah |
|---|---|---|
| kode \`OB-001\` | kode obat nasional | kodeku hanya berarti di aplikasiku |
| nama, teks bebas | zat aktif | "Paracetamol" dan "Parasetamol" dianggap berbeda |
| jenis: tablet, kapsul, sirup, salep | bentuk sediaan | empat pilihan; tetes mata tidak muat |
| (tidak ada) | kekuatan, misalnya 500 mg | hilang sama sekali |
| satu tanggal kedaluwarsa | per nomor batch | dua kiriman dianggap satu |

Yang paling parah adalah kekuatan obat. Aplikasiku tidak bisa membedakan tablet 250 mg dan 500 mg selain dari tulisan di namanya. Untuk menghitung stok, itu tidak mengganggu. Begitu datanya dipakai orang lain, itu berbahaya.

Pelajarannya: data yang cukup untuk aplikasiku belum tentu cukup untuk **siapa pun selain aplikasiku**. Menambahkan kolom kode baku sejak awal jauh lebih murah daripada menebaknya dari nama dua tahun kemudian.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengubah label satuan tanpa mengubah angkanya',
      kenapa: 'Nilainya menjadi salah belasan kali.',
      benar: 'Kalikan, lalu periksa kisarannya.'
    },
    {
      salah: 'Menganggap lolos validasi berarti benar',
      kenapa: 'Validasi bentuk tidak memeriksa arti.',
      benar: 'Tambahkan pemeriksaan kisaran dan rujukan.'
    },
    {
      salah: 'Memetakan kode dengan menebak nama',
      kenapa: '"HB" bisa berarti beberapa hal.',
      benar: 'Buat tabel pemetaan yang disetujui petugasnya.'
    },
    {
      salah: 'Membuang data yang ditolak',
      kenapa: 'Tidak ada yang tahu ada yang hilang.',
      benar: 'Simpan di antrean perbaikan dengan alasannya.'
    }
  ],

  analogi: `Stopkontak dan tegangan. Adaptor membuat colokannya muat, dan itu urusan bentuk. Tetapi kalau tegangannya 110 sedangkan alatmu butuh 220, colokan yang muat justru membuat orang lengah.`,

  latihan: [
    'Petakan satu tabel di proyekmu ke resource FHIR yang paling mirip.',
    'Tambahkan kreatinin beserta konversi satuannya ke contoh.',
    'Buat pemeriksaan yang menolak tanggal hasil di masa depan.',
    'Baca satu contoh resource Condition di dokumentasi SATUSEHAT.'
  ],
  kunci: [
    {
      petunjuk: 'Ambil satu tabelmu, lalu tanyakan untuk setiap kolom: FHIR sudah punya tempat untuk ini, atau tidak?',
      jawab: `**Contoh: tabel \`reservasi\`** dari aplikasi pemesanan jadwal, dipetakan ke resource **Appointment**.

| Kolom | Di FHIR | Catatan |
|---|---|---|
| \`id\` | \`identifier\` | nomor kita disimpan di sini, lengkap dengan nama sistemnya |
| \`user_id\` | \`participant.actor\` → Patient | pasiennya resource tersendiri, bukan sekadar nama |
| \`petugas_id\` | \`participant.actor\` → Practitioner | |
| \`mulai\`, \`selesai\` | \`start\`, \`end\` | wajib menyertakan zona waktu |
| \`status\` | \`status\` | harus salah satu dari daftar baku, misalnya \`booked\`, \`arrived\`, \`cancelled\` |
| \`catatan\` | \`comment\` | |
| \`warna_label\` | tidak ada | milik tampilan kita, jangan dikirim |

**Yang paling banyak mengajari adalah kolom status.** Punyaku berisi "menunggu", "oke", dan "batal". Di daftar baku ada bedanya antara dibatalkan dan **tidak datang** (\`noshow\`), yang di tabelku tercampur.

**Kalau tidak ada tempatnya, jangan dipaksakan.** FHIR menyediakan \`extension\` untuk itu, tetapi penerimanya tidak wajib memahaminya.`
    },
    {
      petunjuk: 'Kreatinin punya kode LOINC 2160-0. Satuan yang umum: mg/dL dan µmol/L. Berapa kali bedanya?',
      bahasa: 'python',
      kode: `KODE = {"Kreatinin": "2160-0", "Creatinine": "2160-0", "Creat": "2160-0"}; UBAH = {("2160-0", "umol/L"): 1 / 88.42, ("2160-0", "mg/dL"): 1}; WAJAR = {"2160-0": (.1, 30)}
def observasi(nama, nilai, satuan):
    k = KODE[nama]; satuan = satuan.replace("µ", "u").replace("μ", "u")
    if (k, satuan) not in UBAH: return f"DITOLAK: satuan '{satuan}' tidak dikenal"
    v = nilai * UBAH[k, satuan]; return f"{v:.2f} mg/dL" if WAJAR[k][0] <= v <= WAJAR[k][1] else f"DITOLAK: {v:.2f} mg/dL di luar yang masuk akal"
for x in (("Kreatinin", 1.1, "mg/dL"), ("Creatinine", 97, "µmol/L"), ("Creat", 97, "mg/dL"), ("Creat", 1.1, "umol/L"), ("Kreatinin", 1.1, "mg/L")): print(*x, "->", observasi(*x))
print("dari mana 88,42: 1 mg/dL = 10 mg/L, dibagi massa molar 113,12 g/mol =", round(10 / 113.12 * 1000, 1), "umol/L")`,
      keluaran: `Kreatinin 1.1 mg/dL -> 1.10 mg/dL
Creatinine 97 µmol/L -> 1.10 mg/dL
Creat 97 mg/dL -> DITOLAK: 97.00 mg/dL di luar yang masuk akal
Creat 1.1 umol/L -> DITOLAK: 0.01 mg/dL di luar yang masuk akal
Kreatinin 1.1 mg/L -> DITOLAK: satuan 'mg/L' tidak dikenal
dari mana 88,42: 1 mg/dL = 10 mg/L, dibagi massa molar 113,12 g/mol = 88.4 umol/L`,
      catatan: `**1 mg/dL = 88,42 µmol/L.** Jadi orang yang sama terbaca 1,1 di satu laboratorium dan 97 di laboratorium lain.

**Pemeriksaan "masuk akal" menangkap kedua satuan yang tertukar,** karena bedanya hampir sembilan puluh kali. Untuk hemoglobin bedanya hanya 1,6 kali, dan tertukar pun tetap tampak wajar. Karena itu satuannya harus selalu ikut dikirim.

**Huruf µ punya dua bentuk di Unicode** yang tampak sama persis. Tanpa menyamakannya, sebagian data ditolak dan tidak ada yang tahu sebabnya.`
    },
    {
      petunjuk: 'Bandingkan dengan waktu sekarang di zona waktu yang sama. Beri kelonggaran sedikit untuk jam yang tidak persis sama.',
      bahasa: 'python',
      kode: `from datetime import datetime, timedelta, timezone
SEKARANG = datetime(2027, 3, 4, 3, 0, tzinfo=timezone.utc)                                 # 10.00 WIB
def periksa(teks, lahir="1990-01-01", longgar=timedelta(minutes=5)):
    try: t = datetime.fromisoformat(teks)
    except ValueError: return "ditolak: bukan tanggal yang sah"
    if t.tzinfo is None: return "ditolak: tanpa zona waktu"
    if t > SEKARANG + longgar: return f"ditolak: {t - SEKARANG} di masa depan"
    if t.date().isoformat() < lahir: return "ditolak: sebelum pasiennya lahir"
    return "diterima"
for x in ("2027-03-04T09:30:00+07:00", "2027-03-04T09:30:00+00:00", "2027-03-04T09:30:00", "2027-03-04T10:03:00+07:00", "2072-03-04T09:30:00+07:00", "2027-02-30T09:30:00+07:00", "0207-03-04T09:30:00+07:00"): print(x, "->", periksa(x))`,
      keluaran: `2027-03-04T09:30:00+07:00 -> diterima
2027-03-04T09:30:00+00:00 -> ditolak: 6:30:00 di masa depan
2027-03-04T09:30:00 -> ditolak: tanpa zona waktu
2027-03-04T10:03:00+07:00 -> diterima
2072-03-04T09:30:00+07:00 -> ditolak: 16436 days, 23:30:00 di masa depan
2027-02-30T09:30:00+07:00 -> ditolak: bukan tanggal yang sah
0207-03-04T09:30:00+07:00 -> ditolak: sebelum pasiennya lahir`,
      catatan: `**Baris kedua adalah kesalahan yang paling sering.** Jam 09.30 WIB dikirim dengan label "+00:00". Hasilnya enam setengah jam di masa depan, dan pemeriksaan inilah yang menangkapnya.

**Kelonggaran lima menit diperlukan,** karena jam di alat laboratorium dan di server tidak pernah persis sama.

**Tanpa zona waktu lebih baik ditolak daripada ditebak.** Indonesia punya tiga zona, dan rumah sakit di Makassar akan selalu meleset satu jam kalau kamu menganggap semuanya WIB.`
    },
    {
      petunjuk: 'Cari bagian "Condition" di dokumentasinya, lalu jawab: apa yang wajib ada, dan resource mana yang ditunjuknya?',
      jawab: '**Kerangkanya kira-kira seperti ini** (nomornya karangan; bandingkan dengan contoh terbaru di dokumentasinya):',
      bahasa: 'teks',
      kode: `{
  "resourceType": "Condition",
  "clinicalStatus": { "coding": [ { "system": ".../condition-clinical", "code": "active" } ] },
  "category": [ { "coding": [ { "code": "encounter-diagnosis" } ] } ],
  "code": { "coding": [ { "system": "http://hl7.org/fhir/sid/icd-10",
                          "code": "K35.8", "display": "..." } ] },
  "subject":   { "reference": "Patient/100000000000" },
  "encounter": { "reference": "Encounter/aaaa-bbbb" }
}`,
      catatan: `**Yang patut diperhatikan saat membacanya:**

- **\`code\` berisi daftar.** Satu diagnosis boleh ditulis dengan ICD-10 dan sistem lain sekaligus
- **\`system\` tidak boleh hilang.** "K35.8" tanpa nama sistemnya hanya tiga huruf dan angka
- **\`subject\` dan \`encounter\` adalah penunjuk.** Pasien dan kunjungannya harus sudah terdaftar. Kalau urutannya terbalik, pengirimannya ditolak
- **\`clinicalStatus\` bukan status pengiriman,** melainkan apakah penyakitnya masih aktif atau sudah sembuh

**Pertanyaan yang bagus untuk dibawa pulang:** kalau dokter mengubah diagnosisnya keesokan hari, apakah kita membuat Condition baru, atau memperbarui yang lama? Cari jawabannya di dokumentasi yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'med-skrining',
  judul: 'Menilai Tes: Sensitivitas, Spesifisitas & Nilai Prediktif',
  kategori: 'med',
  tag: ['sensitivitas', 'spesifisitas', 'nilai prediktif', 'prevalensi', 'roc', 'kappa', 'skrining'],
  ringkas: 'Tes yang 95% akurat bisa salah pada lima dari enam hasil positifnya. Yang menentukan adalah seberapa jarang penyakitnya.',

  fungsi: `**Menerjemahkan "akurasi" menjadi jawaban atas pertanyaan pasien: kalau hasilku positif, seberapa mungkin aku sakit?**

Terpakai di:

- **Skrining massal** — siapa yang sebaiknya dites?
- **Model AI kesehatan** — menilai dengan angka yang tepat
- **Deteksi penipuan dan spam** — masalah yang sama bentuknya
- **Membaca berita kesehatan** — "tes 99% akurat" artinya apa?`,

  feynman: {
    inti: `Di sebuah desa berisi 1.000 orang, hanya satu yang bisa membelah kayu dengan tangan kosong. Kamu punya alat pendeteksi yang benar 95%. Semua orang dites.

Alat itu berbunyi untuk si pembelah kayu. Ia juga berbunyi untuk 5% orang biasa: **sekitar 50 orang**.

Jadi ada 51 bunyi dan hanya satu yang benar. Alatnya tidak rusak. Orang biasanya yang terlalu banyak.`,
    istilah: [
      { awam: 'dari yang sakit, berapa yang ketahuan', teknis: 'sensitivitas (kepekaan)' },
      { awam: 'dari yang sehat, berapa yang dinyatakan sehat', teknis: 'spesifisitas (kekhususan)' },
      { awam: 'dari yang positif, berapa yang benar sakit', teknis: 'nilai prediktif positif (PPV)' },
      { awam: 'seberapa umum penyakitnya', teknis: 'prevalensi' },
      { awam: 'kesepakatan setelah dikurangi kebetulan', teknis: 'kappa Cohen' }
    ],
    uji: [
      'Kenapa PPV berubah padahal tesnya sama?',
      'Kenapa tes ulang sangat menolong?',
      'Kenapa 90% setuju bisa berarti hampir tidak ada kesepakatan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung PPV dari prevalensi, memilih ambang menurut akibatnya, dan menilai kesepakatan dua penilai.',
    alat: ['Tabel 2×2', 'Lembar kerja', 'Python'],
    langkah: [
      { judul: 'Tentukan siapa yang dites',
        isi: `Prevalensi di kelompok itu, bukan di seluruh negeri.` },
      { judul: 'Hitung per 10.000 orang',
        isi: `Angka orang lebih mudah dipahami daripada persen.` },
      { judul: 'Pilih ambang',
        isi: `Mana yang lebih buruk: melewatkan atau salah menuduh?` },
      { judul: 'Rencanakan langkah kedua',
        isi: `Tes lanjutan yang tidak berkaitan dengan yang pertama.` },
      { judul: 'Uji di tempat lain',
        isi: `Kepekaan pun bisa berubah di kelompok pasien yang berbeda.` }
    ],
    cek: [
      'Prevalensi disebutkan',
      'PPV dan NPV dilaporkan, bukan hanya akurasi',
      'Ambang punya alasan',
      'Ada rencana untuk hasil positif keliru'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 95 benar dan 495 keliru, dari tes yang sama bagusnya',

  konsep: `
**Dua arah yang sering tertukar**

Sensitivitas menjawab "kalau sakit, seberapa sering positif?". Pasien bertanya sebaliknya: "kalau positif, seberapa mungkin sakit?". Penghubung keduanya adalah aturan Bayes, yang dibahas di Probabilitas dan Statistika.

**Sifat tes dan sifat tempat**

| Ukuran | Bergantung pada |
|---|---|
| sensitivitas, spesifisitas | tes dan ambangnya, juga beratnya penyakit di kelompok itu |
| PPV, NPV | tes **dan** prevalensi |

Karena itu tes yang bagus di rumah sakit rujukan bisa mengecewakan saat dipakai menyaring semua orang.

**Ambang**

Menurunkan ambang menangkap lebih banyak orang sakit dan menuduh lebih banyak orang sehat. AUC merangkum semua ambang sekaligus, tetapi alat yang dipakai hanya punya **satu** ambang. Jadi laporkan juga angka di ambang itu.

**Manfaat bersih**

Ukuran ini menggabungkan yang benar dan yang keliru dengan bobot menurut keputusannya. Kalau hasilnya tidak lebih baik daripada "obati semua" atau "tidak ada", tesnya tidak menolong, setinggi apa pun AUC-nya.

**Kappa**

Kalau 93% foto normal, dua dokter yang menjawab "normal" hampir terus-menerus akan sering setuju. Kappa membuang kesepakatan yang datang dari kebetulan itu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def ppv(prev, se, sp):
    b, s = prev * se, (1 - prev) * (1 - sp)
    return b / (b + s)`,
      penjelasan: `
**Bagian 1**: pada penyakit yang diderita 1% orang, 95 positif benar tenggelam di antara 495 positif keliru. PPV-nya **16%**. Pada prevalensi 40%, tes yang sama mencapai 93%. Hasil negatif sebaliknya selalu menenangkan.

**Bagian 2**: tes kedua yang tidak berkaitan menaikkan 16% menjadi 78%. Kalau tes keduanya salah karena sebab yang sama, kenaikan ini tidak terjadi.

**Bagian 4**: pada ambang keputusan 10%, "obati semua" bernilai 0, sedangkan memakai tes 6,1.

**Bagian 5**: keduanya setuju 90%. Kappa-nya 0,23 dan 0,80.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tes yang 95% akurat, dan kenapa sebagian
# besar hasil positifnya bisa keliru.
# ============================================
import random

r = random.Random(8)
SENS, SPES = .95, .95


def ppv(prev, se=SENS, sp=SPES):
    b, s = prev * se, (1 - prev) * (1 - sp)
    return b / (b + s)


def npv(prev, se=SENS, sp=SPES):
    return (1 - prev) * sp / ((1 - prev) * sp + prev * (1 - se))


print("1) 10.000 orang, tes dengan kepekaan dan kekhususan 95%")
for prev in (.001, .01, .1, .4):
    sakit = 10000 * prev
    print(f"   sakit {prev:5.1%}: positif benar {sakit * SENS:5.0f},"
          f" positif keliru {(10000 - sakit) * (1 - SPES):4.0f}"
          f" -> kalau positif, sakit {ppv(prev):4.0%};"
          f" kalau negatif, sehat {npv(prev):.2%}")

print("\n2) Diulang dengan tes kedua yang tidak berkaitan")
p = .01
for k in (1, 2, 3):
    p = ppv(p)
    print(f"   setelah {k} kali positif: {p:.0%}")

print("\n3) Memilih ambang")
S = [r.gauss(62, 10) for _ in range(5000)]
H = [r.gauss(45, 10) for _ in range(5000)]
for a in (40, 50, 54, 60, 70):
    se = sum(x >= a for x in S) / 5000
    sp = sum(x < a for x in H) / 5000
    print(f"   ambang {a}: peka {se:4.0%}, khusus {sp:4.0%},"
          f" dari 100 positif (2% sakit): {100 * ppv(.02, se, sp):.0f} benar")
A = sorted([(x, 1) for x in S] + [(x, 0) for x in H])
jml = sum(i for i, (_, y) in enumerate(A, 1) if y)
print(f"   AUC {(jml - 5000 * 5001 / 2) / 5000 ** 2:.2f}:"
      " peluang orang sakit skornya lebih tinggi dari orang sehat")

print("\n4) Manfaat bersih: apakah tesnya mengubah keputusan?")
prev = .10
for ambang in (.05, .10, .20):
    w = ambang / (1 - ambang)              # berapa keliru per benar
    se = sum(x >= 54 for x in S) / 5000
    fp = sum(x >= 54 for x in H) / 5000
    m = {"obati semua": prev - (1 - prev) * w,
         "pakai tes": prev * se - (1 - prev) * fp * w, "tidak ada": 0}
    print(f"   mau mengobati kalau peluang > {ambang:.0%}:",
          {k: round(100 * v, 1) for k, v in m.items()})

print("\n5) Dua dokter setuju 90%: seberapa hebat?")
for nama, T in (("kelainan langka", (2, 5, 5, 88)),
                ("separuh-separuh", (45, 5, 5, 45))):
    a, b, c, d = T
    po = (a + d) / 100
    pe = ((a + b) * (a + c) + (c + d) * (b + d)) / 10000
    print(f"   {nama}: setuju {po:.0%}, kebetulan {pe:.0%},"
          f" kappa {(po - pe) / (1 - pe):.2f}")`
  },

  output: `1) 10.000 orang, tes dengan kepekaan dan kekhususan 95%
   sakit  0.1%: positif benar    10, positif keliru  500 -> kalau positif, sakit   2%; kalau negatif, sehat 99.99%
   sakit  1.0%: positif benar    95, positif keliru  495 -> kalau positif, sakit  16%; kalau negatif, sehat 99.95%
   sakit 10.0%: positif benar   950, positif keliru  450 -> kalau positif, sakit  68%; kalau negatif, sehat 99.42%
   sakit 40.0%: positif benar  3800, positif keliru  300 -> kalau positif, sakit  93%; kalau negatif, sehat 96.61%

2) Diulang dengan tes kedua yang tidak berkaitan
   setelah 1 kali positif: 16%
   setelah 2 kali positif: 78%
   setelah 3 kali positif: 99%

3) Memilih ambang
   ambang 40: peka  99%, khusus  30%, dari 100 positif (2% sakit): 3 benar
   ambang 50: peka  89%, khusus  69%, dari 100 positif (2% sakit): 6 benar
   ambang 54: peka  79%, khusus  82%, dari 100 positif (2% sakit): 8 benar
   ambang 60: peka  58%, khusus  93%, dari 100 positif (2% sakit): 15 benar
   ambang 70: peka  21%, khusus  99%, dari 100 positif (2% sakit): 38 benar
   AUC 0.89: peluang orang sakit skornya lebih tinggi dari orang sehat

4) Manfaat bersih: apakah tesnya mengubah keputusan?
   mau mengobati kalau peluang > 5%: {'obati semua': 5.3, 'pakai tes': 7.0, 'tidak ada': 0}
   mau mengobati kalau peluang > 10%: {'obati semua': 0.0, 'pakai tes': 6.1, 'tidak ada': 0}
   mau mengobati kalau peluang > 20%: {'obati semua': -12.5, 'pakai tes': 3.8, 'tidak ada': 0}

5) Dua dokter setuju 90%: seberapa hebat?
   kelainan langka: setuju 90%, kebetulan 87%, kappa 0.23
   separuh-separuh: setuju 90%, kebetulan 50%, kappa 0.80`,

  proyek: [
    {
      nama: '"Cocok 100%" dengan kanker (sistem pakar THT, praktikum Kecerdasan Buatan)',
      isi: `Sistem pakar THT di praktikumku menampilkan **persentase kecocokan** gejala. Untuk catatan ini kuperiksa apa arti angka 100% itu.

"Kanker Leher Metastatik" di daftarnya hanya punya **satu** gejala: benjolan di leher. Jadi siapa pun yang meraba benjolan di leher mendapat kecocokan 100%. Dari 17 penyakit yang bukan kanker atau tumor, 4 di antaranya, kalau semua gejalanya ada, juga menampilkan "kanker 100%". Sinusitis Maksilaris termasuk di dalamnya.

Lalu kubuat pasien tiruan: setiap gejala penyakitnya muncul dengan peluang 80%, gejala lain 3%. Aturan "ada kanker atau tumor yang cocok 100%" kunilai sebagai tes:

- Sensitivitas **55%**, spesifisitas **80%**
- Kalau 1 dari 100 pasien memang menderita kanker, PPV-nya **2,7%**

Artinya dari 100 orang yang melihat "kanker 100%", sekitar 97 tidak menderitanya. Angka peluang gejalanya karanganku, jadi 2,7% bukan hasil untuk pasien nyata. Tetapi arahnya pasti: persentase kecocokan **bukan** peluang sakit.

Yang akan kuubah lebih dulu adalah tulisannya. "3 dari 3 gejala cocok" jujur. "100%" di sebelah nama penyakit berat akan dibaca sebagai vonis.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan akurasi saja',
      kenapa: 'Menjawab "sehat" untuk semua orang pun akurat kalau penyakitnya langka.',
      benar: 'Laporkan sensitivitas, spesifisitas, dan PPV.'
    },
    {
      salah: 'Memakai PPV dari kelompok lain',
      kenapa: 'Prevalensinya berbeda.',
      benar: 'Hitung ulang untuk tempatmu.'
    },
    {
      salah: 'Memilih ambang 0,5 karena bawaan',
      kenapa: 'Akibat dua kesalahan itu jarang seimbang.',
      benar: 'Pilih dari akibatnya.'
    },
    {
      salah: 'Menganggap tes ulang selalu menolong',
      kenapa: 'Kesalahan yang sama terulang.',
      benar: 'Pakai cara yang berbeda.'
    }
  ],

  analogi: `Alarm asap di dapur. Ia hampir selalu berbunyi kalau ada kebakaran, jadi sangat peka. Tetapi sebagian besar bunyinya berasal dari ikan goreng, karena orang menggoreng ikan jauh lebih sering daripada rumahnya terbakar.`,

  latihan: [
    'Hitung PPV untuk prevalensi 5% dengan tangan, memakai 10.000 orang.',
    'Berapa spesifisitas yang dibutuhkan supaya PPV 50% pada prevalensi 1%?',
    'Hitung kappa untuk dua orang yang menilai 20 fotomu.',
    'Cari berita tentang tes kesehatan dan tuliskan angka yang tidak disebutkannya.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi 10.000 orang menjadi sakit dan sehat. Lalu hitung yang positif di masing-masing kelompok.',
      jawab: `- Sakit: 5% × 10.000 = 500 → positif benar: 95% × 500 = **475**
- Sehat: 9.500 → positif keliru: 5% × 9.500 = **475**
- PPV = 475 / (475 + 475) = **50%**

| | Sakit | Sehat | Jumlah |
|---|---|---|---|
| Positif | 475 | 475 | 950 |
| Negatif | 25 | 9.025 | 9.050 |
| Jumlah | 500 | 9.500 | 10.000 |

**Tes yang "95% akurat" sama tepatnya dengan melempar koin,** begitu hasilnya positif. Kebetulan angkanya pas di sini: prevalensi 5% sama dengan tingkat kelirunya 5%.

**NPV-nya sangat baik:** 9.025 / 9.050 = 99,7%. Jadi tes ini jauh lebih berguna untuk **menyingkirkan** penyakit daripada memastikannya.

**Memakai jumlah orang jauh lebih mudah daripada memakai rumus.** Kalau harus menjelaskannya kepada keluargamu, gambar tabel ini.`
    },
    {
      petunjuk: 'Supaya PPV 50%, banyaknya positif keliru harus sama dengan positif benar.',
      jawab: `- Positif benar per 10.000: 100 × 0,95 = 95
- Positif keliru harus 95 juga, dari 9.900 orang sehat
- 95 / 9.900 = 0,96%
- **Spesifisitas = 99,04%**`,
      bahasa: 'python',
      kode: `def ppv(prev, se, sp): return prev * se / (prev * se + (1 - prev) * (1 - sp))
def butuh(prev, target, se=.95): return 1 - prev * se * (1 - target) / target / (1 - prev)
for prev in (.1, .01, .001):
    for t in (.5, .9): s = butuh(prev, t); print(f"prevalensi {prev:>5.1%}, PPV {t:.0%}: spesifisitas {s:.3%} (diperiksa: PPV {ppv(prev, .95, s):.0%})")
print(f"kalau sensitivitasnya dinaikkan menjadi 100%, spesifisitas tetap 95%: PPV {ppv(.01, 1, .95):.0%}")`,
      keluaran: `prevalensi 10.0%, PPV 50%: spesifisitas 89.444% (diperiksa: PPV 50%)
prevalensi 10.0%, PPV 90%: spesifisitas 98.827% (diperiksa: PPV 90%)
prevalensi  1.0%, PPV 50%: spesifisitas 99.040% (diperiksa: PPV 50%)
prevalensi  1.0%, PPV 90%: spesifisitas 99.893% (diperiksa: PPV 90%)
prevalensi  0.1%, PPV 50%: spesifisitas 99.905% (diperiksa: PPV 50%)
prevalensi  0.1%, PPV 90%: spesifisitas 99.989% (diperiksa: PPV 90%)
kalau sensitivitasnya dinaikkan menjadi 100%, spesifisitas tetap 95%: PPV 17%`,
      catatan: `**Dari 95% ke 99% terdengar kecil, padahal tingkat kelirunya harus turun lima kali lipat.** Perhatikan (1 − spesifisitas), bukan spesifisitasnya.

**Menaikkan sensitivitas hampir tidak menolong PPV,** seperti di baris terakhir. Untuk penyakit yang jarang, yang menentukan adalah seberapa jarang tesnya menuduh orang sehat.

**Itulah kenapa skrining dilakukan dua tahap:** tes pertama yang murah dan peka, lalu tes kedua yang sangat khusus.`
    },
    {
      petunjuk: 'Hitung berapa yang sama, lalu berapa yang diharapkan sama kalau keduanya menebak menurut kebiasaannya masing-masing.',
      bahasa: 'python',
      kode: `from collections import Counter
A = "BBBBBBBBBBBBTTTTTTTT"; B = "BBBBBBBBBTTTTTTTTTBB"                                    # B = bagus, T = tidak
def kappa(A, B): n = len(A); po = sum(a == b for a, b in zip(A, B)) / n; ca, cb = Counter(A), Counter(B); pe = sum(ca[k] * cb[k] for k in ca) / n ** 2; return po, pe, (po - pe) / (1 - pe)
print("setuju {:.0%}, kebetulan {:.0%}, kappa {:.2f}".format(*kappa(A, B))); print("tabel:", {f"{a}{b}": n for (a, b), n in sorted(Counter(zip(A, B)).items())})
C, D = "B" * 18 + "BT", "B" * 18 + "TB"; print("hampir semua bagus: setuju {:.0%}, kebetulan {:.0%}, kappa {:.2f}".format(*kappa(C, D)))`,
      keluaran: `setuju 75%, kebetulan 51%, kappa 0.49
tabel: {'BB': 9, 'BT': 3, 'TB': 2, 'TT': 6}
hampir semua bagus: setuju 90%, kebetulan 90%, kappa -0.05`,
      catatan: `**Cara menghitungnya dengan tangan untuk contoh pertama:**

- Sama: 15 dari 20 = 75%
- Orang pertama menjawab "bagus" 12 kali, orang kedua 11 kali. Kebetulan sama-sama "bagus": 0,60 × 0,55 = 0,33. Kebetulan sama-sama "tidak": 0,40 × 0,45 = 0,18. Jumlahnya 0,51
- Kappa = (0,75 − 0,51) / (1 − 0,51) = **0,49**

**Baris terakhir mengejutkan:** setuju 90%, tetapi kappanya di bawah nol. Keduanya hampir selalu menjawab "bagus", dan satu-satunya saat mereka menemukan yang jelek, mereka tidak sepakat.

**Setelah menghitung, bicarakan yang berbeda.** Sering ternyata definisi "bagus"-nya yang berbeda, bukan matanya.`
    },
    {
      petunjuk: 'Siapkan daftar angka yang seharusnya ada, lalu centang mana yang disebut beritanya.',
      jawab: `**Yang hampir selalu hilang:**

| Pertanyaan | Kenapa penting |
|---|---|
| "Akurat 95%" itu sensitivitas, spesifisitas, atau gabungan? | tanpa itu, angkanya tidak bisa dipakai |
| Diuji pada berapa orang? Berapa yang benar-benar sakit? | 95% dari 20 orang hampir tidak berarti apa-apa |
| Diuji pada siapa? | orang yang jelas sakit lawan yang jelas sehat selalu tampak mudah |
| Dibandingkan dengan apa? | kebenarannya harus dari tes yang sudah dipercaya |
| Seberapa sering penyakitnya di masyarakat? | tanpa itu, PPV tidak bisa dihitung |
| Siapa yang membiayai? Sudah ditinjau peneliti lain? | |

**Contoh** (berita karangan yang bentuknya biasa): "Aplikasi deteksi batuk ini 97% akurat!" Setelah dicari, 97% itu sensitivitasnya, diuji pada 90 orang yang sudah dirawat. Spesifisitasnya 60%. Kalau dipakai di kota dengan prevalensi 0,5%, dari 100 yang positif hanya sekitar satu yang benar-benar sakit.

**Judul yang jujur akan berbunyi:** "Aplikasi ini jarang melewatkan orang sakit, tetapi sering menuduh orang sehat."

**Latihan ini berguna di luar kesehatan juga:** pendeteksi tulisan AI, pendeteksi penipuan, dan pengenal wajah semuanya punya pertanyaan yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'med-cdss',
  judul: 'Sistem Pendukung Keputusan Klinis',
  kategori: 'med',
  tag: ['cdss', 'interaksi obat', 'alert fatigue', 'skor peringatan dini', 'news2', 'dosis', 'peringatan'],
  ringkas: 'Komputer memeriksa resep dan tanda bahaya. Tantangan terbesarnya bukan menemukan masalah, melainkan tahu kapan harus diam.',

  fungsi: `**Mengingatkan tenaga kesehatan pada saat yang tepat, tanpa mengambil alih keputusannya.**

Terpakai di:

- **Peresepan elektronik** — alergi, dosis, interaksi obat
- **Bangsal perawatan** — skor peringatan dini
- **Laboratorium** — hasil kritis langsung dikabarkan
- **Alat bantu apa pun** — setiap notifikasi punya masalah yang sama`,

  feynman: {
    inti: `Kamu punya teman yang selalu memperingatkan: "Awas ada batu. Awas daun. Awas bayangan." Setelah satu jam kamu berhenti mendengarkan. Lalu ia berkata, "Awas lubang," dan kamu jatuh.

Temanmu tidak salah satu kali pun. Ia hanya tidak memilih.

Sistem yang memperingatkan dokter tentang segala hal akan diklik "tutup" tanpa dibaca, termasuk peringatan yang menyelamatkan nyawa. **Peringatan adalah persediaan yang bisa habis.**`,
    istilah: [
      { awam: 'sistem yang membantu keputusan klinis', teknis: 'CDSS (Clinical Decision Support System)' },
      { awam: 'lelah oleh peringatan sampai mengabaikannya', teknis: 'alert fatigue' },
      { awam: 'dua obat yang saling memengaruhi', teknis: 'interaksi obat' },
      { awam: 'jumlah poin dari beberapa tanda vital', teknis: 'early warning score' },
      { awam: 'menolak peringatan dengan alasan tertulis', teknis: 'override' }
    ],
    uji: [
      'Kenapa menambah peringatan bisa menurunkan keselamatan?',
      'Kenapa beberapa tanda yang "agak buruk" lebih penting daripada satu per satu?',
      'Kenapa sistem ini tidak boleh memutuskan sendiri?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis pemeriksaan resep sederhana, memberi tingkat pada peringatan, dan memilih ambang dari sisi pembacanya.',
    alat: ['Basis data interaksi obat', 'Standar CDS Hooks', 'Python'],
    langkah: [
      { judul: 'Mulai dari yang berat',
        isi: `Alergi, dosis berlebih, dan pasangan obat berbahaya.` },
      { judul: 'Beri tingkat',
        isi: `Hanya yang berat yang menghentikan pekerjaan.` },
      { judul: 'Beri jalan keluar',
        isi: `Saran pengganti atau dosis yang benar, bukan hanya larangan.` },
      { judul: 'Minta alasan saat ditolak',
        isi: `Alasan itu bahan perbaikan aturannya.` },
      { judul: 'Ukur yang ditolak',
        isi: `Aturan yang selalu ditolak sebaiknya dihapus.` }
    ],
    cek: [
      'Peringatan punya tingkat',
      'Setiap peringatan menyebut alasannya',
      'Keputusan akhir tetap pada manusia',
      'Data yang hilang diakui, bukan dianggap normal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 16.856 peringatan yang mencegah satu persen bahaya',

  konsep: `
**Lima "tepat"**

Informasi yang tepat, kepada orang yang tepat, dalam bentuk yang tepat, lewat saluran yang tepat, pada saat yang tepat. Peringatan alergi yang muncul **setelah** obatnya diminum gagal di yang terakhir.

**Aturan resep**

| Pemeriksaan | Data yang dibutuhkan |
|---|---|
| alergi | golongan obat, bukan hanya namanya |
| dosis | berat badan, umur, fungsi ginjal |
| obat dobel | zat aktif, karena merek bisa berbeda |
| interaksi | pasangan golongan |

Semua bergantung pada data yang rapi. Alergi yang ditulis di kolom catatan tidak akan pernah diperiksa.

**Skor peringatan dini**

Tanda vital diberi poin 0–3, lalu dijumlahkan. Contoh di sini memakai empat ukuran dari NEWS2. Skor aslinya juga memperhitungkan suhu, kesadaran, dan pemakaian oksigen, dan totalnya 5 ke atas meminta tinjauan segera.

**Aturan atau model?**

Aturan mudah dijelaskan dan mudah diperiksa. Model bisa menangkap pola yang lebih rumit, tetapi perlu diuji di tempat pemakaiannya dan dipantau terus. Topik MLOps di Kapita Selekta membahas kenapa model bisa menua.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`batas = min(d["maks"], d.get("mg_kg", 1e9) * pasien["kg"])
if mg > batas:
    H.append(("berat", f"{o} {mg} mg, batas {batas:.0f} mg"))`,
      penjelasan: `
**Bagian 1**: 1.000 mg parasetamol sehari wajar untuk orang dewasa, tetapi terlalu banyak untuk anak 12 kg (batas 720). Resep ketiga tampak aman per obat; barulah saat dilihat zat aktifnya ketahuan jumlahnya **4.500 mg**.

**Bagian 2**: ambang paling rendah menghasilkan 16.856 peringatan dan mencegah **1%** bahaya, karena tidak ada yang membacanya. Ambang 1,6 hanya 1.226 peringatan dan mencegah 33%. Kalau terlalu tinggi, 2,5, turun lagi menjadi 30%. Rumus "makin banyak makin diabaikan" adalah anggapanku; bentuk lengkungnya yang penting.

**Bagian 3**: pukul 16 tidak ada satu pun ukuran yang mencapai nilai terburuk, tetapi jumlahnya 7. Penurunannya sudah terlihat sejak pukul 12.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sistem pendukung keputusan klinis: memeriksa
# resep, dan tahu kapan harus diam.
# (Aturan di sini disederhanakan untuk belajar,
# bukan untuk dipakai pada pasien.)
# ============================================
import random

r = random.Random(1)
OBAT = {"amoksisilin": dict(gol="penisilin", mg_kg=50, maks=3000),
        "parasetamol": dict(gol="analgesik", mg_kg=60, maks=4000),
        "warfarin": dict(gol="antikoagulan", maks=10),
        "ibuprofen": dict(gol="nsaid", mg_kg=30, maks=2400),
        "obat flu X": dict(gol="analgesik", isi="parasetamol", maks=4000)}
BENTROK = {frozenset({"antikoagulan", "nsaid"}): ("berat", "perdarahan")}


def periksa(pasien, resep):
    """resep: {obat: mg per hari}"""
    H = []
    zat = {}
    for o, mg in resep.items():
        d = OBAT[o]
        zat.setdefault(d.get("isi", o), []).append((o, mg))
        if d["gol"] in pasien["alergi"]:
            H.append(("berat", f"alergi {d['gol']}: {o}"))
        batas = min(d["maks"], d.get("mg_kg", 1e9) * pasien["kg"])
        if mg > batas:
            H.append(("berat", f"{o} {mg} mg, batas {batas:.0f} mg"))
    for z, L in zat.items():
        if len(L) > 1:
            H.append(("sedang", f"{z} dobel: {' + '.join(o for o, _ in L)}"
                      f" = {sum(m for _, m in L)} mg"))
    G = {OBAT[o]["gol"] for o in resep}
    H += [(t, f"interaksi: {b}") for p, (t, b) in BENTROK.items() if p <= G]
    if "kreatinin" not in pasien and "nsaid" in G:
        H.append(("ringan", "fungsi ginjal belum diperiksa"))
    return H


print("1) Memeriksa resep")
for p, R in (({"kg": 60, "alergi": {"penisilin"}}, {"amoksisilin": 1500}),
             ({"kg": 12, "alergi": set()}, {"parasetamol": 1000}),
             ({"kg": 60, "alergi": set()}, {"parasetamol": 3000,
                                            "obat flu X": 1500}),
             ({"kg": 60, "alergi": set()}, {"warfarin": 5,
                                            "ibuprofen": 1200})):
    print("  ", R)
    for t, x in periksa(p, R):
        print(f"      [{t}] {x}")

print("\n2) Terlalu banyak peringatan, yang penting ikut dilewati")


def sebulan(ambang):
    """Makin banyak peringatan per hari, makin jarang dibaca."""
    L = []
    for _ in range(20000):
        bahaya = r.random() < .01
        skor = r.gauss(2.2 if bahaya else 0, 1)
        L.append((bahaya, skor > ambang))
    muncul = sum(m for _, m in L)
    baca = 1 / (1 + (muncul / 20000 / .05) ** 1.5)
    dapat = sum(b and m for b, m in L)
    return muncul, dapat / muncul, dapat * baca, sum(b for b, _ in L)


for a in (-1, 0, 1, 1.6, 2.5):
    m, tepat, cegah, semua = sebulan(a)
    print(f"   ambang {a:4}: {m:5} peringatan, yang benar {tepat:4.0%},"
          f" bahaya tercegah {cegah / semua:4.0%}")

print("\n3) Skor tanda bahaya dari beberapa ukuran")
ATUR = {"napas": [(8, 3), (11, 1), (20, 0), (24, 2), (999, 3)],
        "saturasi": [(91, 3), (93, 2), (95, 1), (999, 0)],
        "sistol": [(90, 3), (100, 2), (110, 1), (219, 0), (999, 3)],
        "nadi": [(40, 3), (50, 1), (90, 0), (110, 1), (130, 2), (999, 3)]}


def skor(ukur):
    return {k: next(s for b, s in ATUR[k] if v <= b)
            for k, v in ukur.items()}


for jam, u in (("08", dict(napas=18, saturasi=96, sistol=122, nadi=88)),
               ("12", dict(napas=21, saturasi=95, sistol=112, nadi=98)),
               ("16", dict(napas=24, saturasi=93, sistol=104, nadi=112))):
    s = skor(u)
    print(f"   pukul {jam}: {s} -> {sum(s.values())}",
          "PANGGIL DOKTER" if sum(s.values()) >= 5 else "")
print("   yang diukur satu per satu pukul 16: tidak ada yang bernilai 3")`
  },

  output: `1) Memeriksa resep
   {'amoksisilin': 1500}
      [berat] alergi penisilin: amoksisilin
   {'parasetamol': 1000}
      [berat] parasetamol 1000 mg, batas 720 mg
   {'parasetamol': 3000, 'obat flu X': 1500}
      [sedang] parasetamol dobel: parasetamol + obat flu X = 4500 mg
   {'warfarin': 5, 'ibuprofen': 1200}
      [berat] interaksi: perdarahan
      [ringan] fungsi ginjal belum diperiksa

2) Terlalu banyak peringatan, yang penting ikut dilewati
   ambang   -1: 16856 peringatan, yang benar   1%, bahaya tercegah   1%
   ambang    0: 10053 peringatan, yang benar   2%, bahaya tercegah   3%
   ambang    1:  3186 peringatan, yang benar   5%, bahaya tercegah  13%
   ambang  1.6:  1226 peringatan, yang benar  11%, bahaya tercegah  33%
   ambang  2.5:   183 peringatan, yang benar  34%, bahaya tercegah  30%

3) Skor tanda bahaya dari beberapa ukuran
   pukul 08: {'napas': 0, 'saturasi': 0, 'sistol': 0, 'nadi': 0} -> 0 
   pukul 12: {'napas': 2, 'saturasi': 1, 'sistol': 0, 'nadi': 1} -> 4 
   pukul 16: {'napas': 2, 'saturasi': 2, 'sistol': 1, 'nadi': 2} -> 7 PANGGIL DOKTER
   yang diukur satu per satu pukul 16: tidak ada yang bernilai 3`,

  proyek: [
    {
      nama: 'Warna merah yang tidak menghentikan siapa pun (tugas stok apotek, Pemrograman Mobile)',
      isi: `Aplikasi stok apotekku memberi tanda pada setiap obat: aman, hampir kedaluwarsa (kurang dari 30 hari), atau kedaluwarsa. Daftarnya diurutkan dari yang paling dekat. Itu pendukung keputusan dalam bentuk paling sederhana, dan bagian baiknya nyata: yang mendesak ada di atas.

Yang kulihat sekarang:

- **Merah hanya warna.** Tidak ada yang mencegah stok obat kedaluwarsa dikurangi seolah-olah dijual. Untuk hal seberat ini, tandanya seharusnya menghentikan
- **Batasnya sama untuk semua obat.** Tiga puluh hari cukup untuk obat yang laku tiap hari, dan terlambat untuk obat yang laku sebulan sekali. Batas yang lebih berguna: stok dibagi pemakaian harian lebih besar dari sisa hari
- **Salah pilih tampak normal.** Pemilih tanggalnya menerima sampai dua puluh tahun ke depan. Tahun yang salah pilih akan tampil "aman" bertahun-tahun

Yang ketiga cocok dengan butir terakhir daftar periksa di atas. Sistem yang diam bisa berarti "tidak ada masalah" atau "aku tidak tahu", dan di layarku keduanya terlihat sama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menampilkan semua interaksi yang diketahui',
      kenapa: 'Yang penting tenggelam.',
      benar: 'Hanya yang berat yang menyela.'
    },
    {
      salah: 'Memeriksa nama obat, bukan zatnya',
      kenapa: 'Dua merek dengan isi sama lolos.',
      benar: 'Simpan zat aktif dan golongannya.'
    },
    {
      salah: 'Menganggap data kosong berarti normal',
      kenapa: 'Fungsi ginjal yang belum diperiksa dianggap sehat.',
      benar: 'Katakan "belum diketahui".'
    },
    {
      salah: 'Mengunci keputusan',
      kenapa: 'Selalu ada pasien yang tidak cocok dengan aturan.',
      benar: 'Izinkan penolakan dengan alasan.'
    }
  ],

  analogi: `Penumpang yang membantu sopir. Yang baik diam di jalan lurus dan berkata "truk di kanan" pada saatnya. Yang mengomentari setiap mobil membuat sopir memasang musik lebih keras.`,

  latihan: [
    'Tambahkan aturan umur ke pemeriksaan dosis.',
    'Ubah rumus kelelahan di Bagian 2. Di mana ambang terbaiknya sekarang?',
    'Hitung skor untuk napas 25, saturasi 94, sistolik 98, nadi 105.',
    'Catat semua notifikasi ponselmu sehari. Berapa yang mengubah tindakanmu?'
  ],
  kunci: [
    {
      petunjuk: 'Tambahkan umur ke data pasien dan batas umur ke data obat. Pikirkan juga kalau umurnya tidak diketahui.',
      bahasa: 'python',
      kode: `OBAT = {"parasetamol": dict(gol="analgesik", mg_kg=60, maks=4000), "ibuprofen": dict(gol="nsaid", mg_kg=30, maks=2400, umur_min=.5, lansia=.5), "aspirin": dict(gol="nsaid", mg_kg=60, maks=4000, umur_min=16)}      # disederhanakan untuk belajar
def periksa(p, resep):
    H = []
    for o, mg in resep.items():
        d = OBAT[o]; umur = p.get("umur"); batas = min(d["maks"], d["mg_kg"] * p["kg"])
        if umur is None and ("umur_min" in d or "lansia" in d): H.append(("sedang", f"{o}: umur belum diisi, aturan umur tidak bisa diperiksa"))
        elif umur is not None:
            if umur < d.get("umur_min", 0): H.append(("berat", f"{o}: tidak untuk umur di bawah {d['umur_min']} tahun"))
            if umur >= 65 and "lansia" in d: batas *= d["lansia"]
        if mg > batas: H.append(("berat", f"{o} {mg} mg, batas {batas:.0f} mg"))
        if umur is not None and umur < 12 and p["kg"] > 60: H.append(("sedang", f"umur {umur} dengan berat {p['kg']} kg: periksa lagi datanya"))
    return H or "tidak ada peringatan"
for p, R in (({"umur": 7, "kg": 22}, {"aspirin": 500}), ({"umur": 70, "kg": 60}, {"ibuprofen": 1200}), ({"umur": 30, "kg": 60}, {"ibuprofen": 1200}), ({"kg": 60}, {"ibuprofen": 1200}), ({"umur": 5, "kg": 180}, {"parasetamol": 1500})): print(p, R, "->", periksa(p, R))`,
      keluaran: `{'umur': 7, 'kg': 22} {'aspirin': 500} -> [('berat', 'aspirin: tidak untuk umur di bawah 16 tahun')]
{'umur': 70, 'kg': 60} {'ibuprofen': 1200} -> [('berat', 'ibuprofen 1200 mg, batas 900 mg')]
{'umur': 30, 'kg': 60} {'ibuprofen': 1200} -> tidak ada peringatan
{'kg': 60} {'ibuprofen': 1200} -> [('sedang', 'ibuprofen: umur belum diisi, aturan umur tidak bisa diperiksa')]
{'umur': 5, 'kg': 180} {'parasetamol': 1500} -> [('sedang', 'umur 5 dengan berat 180 kg: periksa lagi datanya')]`,
      catatan: `**Umur yang kosong menghasilkan peringatan,** bukan dianggap dewasa. Diam saat tidak bisa memeriksa adalah kesalahan yang paling berbahaya di sistem seperti ini.

**Baris terakhir menangkap salah ketik:** 180 kg untuk anak lima tahun, mungkin maksudnya 18. Tanpa pemeriksaan itu, 1.500 mg dinyatakan aman, padahal batas untuk 18 kg hanya 1.080 mg.

**Angka-angka di sini hanya untuk belajar.** Aturan sungguhan ditentukan bersama apoteker klinis, berasal dari sumber resmi, dan punya tanggal berlaku.`
    },
    {
      petunjuk: 'Rumusnya punya dua angka: seberapa banyak peringatan sampai orang mulai jenuh (0,05), dan seberapa tajam jenuhnya (1,5). Ubah satu per satu.',
      bahasa: 'python',
      kode: `import random
r = random.Random(1); L = [(b := r.random() < .01, r.gauss(2.2 if b else 0, 1)) for _ in range(40000)]; bahaya = sum(b for b, _ in L)
def cegah(a, jenuh, tajam): m = [b for b, s in L if s > a]; return sum(m) / bahaya / (1 + (len(m) / len(L) / jenuh) ** tajam), len(m)
print("jenuh di   tajam   ambang terbaik   bahaya tercegah   peringatan per 1.000 resep")
for jenuh, tajam in ((.05, 1.5), (.01, 1.5), (.2, 1.5), (.05, .5), (.05, 4)):
    c, a, n = max((*cegah(a / 10, jenuh, tajam), a / 10)[::2] + (cegah(a / 10, jenuh, tajam)[1],) for a in range(-10, 40)); print(f"{jenuh:>8.0%} {tajam:>7} {a:>16} {c:>17.0%} {n / 40:>28.0f}")
print(f"kalau tidak pernah jenuh, ambang -1: {cegah(-1, 1e9, 1.5)[0]:.0%}")`,
      keluaran: `jenuh di   tajam   ambang terbaik   bahaya tercegah   peringatan per 1.000 resep
      5%     1.5              2.2               44%                           19
      1%     1.5              2.6               20%                            9
     20%     1.5              1.5               65%                           74
      5%     0.5              1.5               36%                           74
      5%       4              2.0               56%                           29
kalau tidak pernah jenuh, ambang -1: 100%`,
      catatan: `**Semakin cepat orang jenuh, semakin tinggi ambang terbaiknya.** Petugas yang sudah kelelahan hanya boleh diberi peringatan yang benar-benar penting.

**Kalau orang tidak pernah jenuh,** ambang serendah mungkin adalah yang terbaik. Itulah anggapan diam-diam dari sistem yang memunculkan peringatan untuk segalanya.

**Kamu tidak tahu angka jenuh di tempatmu,** tetapi bisa mengukurnya: catat berapa persen peringatan yang ditutup dalam waktu kurang dari dua detik. Kalau 90%, ambangnya terlalu rendah.`
    },
    {
      petunjuk: 'Cocokkan setiap angka ke tabelnya, satu per satu. Hati-hati dengan nilai yang tepat di batas.',
      jawab: `| Ukuran | Nilai | Poin | Kenapa |
|---|---|---|---|
| napas | 25 | **3** | di atas 24 |
| saturasi | 94 | **1** | 94–95 |
| sistolik | 98 | **2** | 91–100 |
| nadi | 105 | **1** | 91–110 |
| **jumlah** | | **7** | |

**Tujuh: panggil dokter sekarang.** Selain jumlahnya, ada satu ukuran yang bernilai 3. Di NEWS2, satu nilai 3 saja sudah meminta perhatian segera, walaupun yang lain normal.

**Tidak satu pun angkanya tampak mengerikan sendirian.** Tekanan 98 bisa normal untuk orang bertubuh kecil, dan nadi 105 bisa karena baru berjalan. Bersama-sama, ceritanya berbeda. Itulah gunanya skor.

**Selisih satu mengubah poinnya:** napas 24 bernilai 2, napas 25 bernilai 3. Karena itu laju napas harus **dihitung** selama satu menit, bukan dikira-kira. Kalau semua pasien di catatan tertulis bernapas tepat 20 kali, itu tanda angkanya dikira-kira.`
    },
    {
      petunjuk: 'Buat tabel kecil dan isi sepanjang hari. Kolom terpenting: "apa yang kulakukan setelah melihatnya?"',
      jawab: `**Contoh hasil sehari:**

| Sumber | Banyak | Yang mengubah tindakanku |
|---|---|---|
| obrolan grup | 64 | 3 |
| pesan langsung | 11 | 9 |
| aplikasi belanja | 12 | 0 |
| media sosial | 17 | 0 |
| bank | 2 | 1 |
| kalender | 3 | 3 |
| **jumlah** | **109** | **16 (15%)** |

**Bandingkan dengan tabel di halaman ini:** "yang benar" 11% dengan ambang 1,6. Ponselmu tidak jauh berbeda dari sistem peringatan rumah sakit.

**Yang paling berbahaya bukan yang tidak berguna, melainkan akibatnya.** Setelah 80 notifikasi kosong, yang ke-81 dari ibumu ikut terlewat.

**Terapkan perbaikan yang sama:** matikan sumber yang nilainya nol selama seminggu, bukan "kurangi". Biarkan pesan langsung dan kalender tetap berbunyi.

**Lalu catat lagi.** Kalau yang mengubah tindakanmu naik dari 15% menjadi 50%, kamu baru saja menaikkan ambang tanpa kehilangan yang penting.`
    }
  ]
});

TOPICS.push({
  id: 'med-sinyal',
  judul: 'Sinyal Biomedis: EKG & Denyut Jantung',
  kategori: 'med',
  tag: ['ekg', 'pan-tompkins', 'qrs', 'hrv', 'filter 50 hz', 'aliasing', 'denyut jantung'],
  ringkas: 'Jantung mengirim sinyal listrik yang lemah dan berderau. Menghitung denyut berarti membersihkannya lebih dulu, baru mencari puncaknya.',

  fungsi: `**Mengubah gelombang yang kotor menjadi angka yang bisa dipercaya, dan tahu kapan angkanya jangan dipercaya.**

Terpakai di:

- **Monitor pasien dan jam tangan** — denyut per menit
- **Pendeteksi irama tidak teratur** — dari jarak antardetak
- **Sensor getaran mesin** — pola yang sama di dunia lain
- **Pengenalan suara** — mencuplik, menyaring, mencari ciri`,

  feynman: {
    inti: `Kamu menghitung tepukan tangan seseorang di seberang lapangan. Ada truk lewat yang menggeram rendah, ada desis angin, dan orangnya kadang berjalan menjauh.

Menghitung "setiap suara yang keras" akan ikut menghitung truk. Yang kamu cari sebenarnya bukan yang keras, melainkan yang **tajam**: naik cepat, turun cepat.

Jadi buang geraman yang lambat, haluskan desis, lalu cari yang berubah mendadak. Itulah tepatnya yang dilakukan pendeteksi detak jantung.`,
    istilah: [
      { awam: 'rekaman listrik jantung', teknis: 'elektrokardiogram (EKG)' },
      { awam: 'lonjakan tajam setiap detak', teknis: 'kompleks QRS, puncaknya R' },
      { awam: 'naik turunnya garis dasar', teknis: 'baseline wander' },
      { awam: 'ragam jarak antardetak', teknis: 'heart rate variability (HRV)' },
      { awam: 'gelombang palsu karena mencuplik terlalu jarang', teknis: 'aliasing' }
    ],
    uji: [
      'Kenapa ambang ketinggian saja menghitung terlalu banyak?',
      'Kenapa rata-rata lima cuplikan menghapus gangguan 50 Hz?',
      'Kenapa satu detak yang terlewat merusak HRV tetapi tidak merusak denyut rata-rata?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat pendeteksi detak dari saringan sederhana dan menilai kesalahannya.',
    alat: ['Basis data PhysioNet', 'Pustaka `neurokit2` atau `wfdb`', 'Python'],
    langkah: [
      { judul: 'Lihat dulu gambarnya',
        isi: `Kenali gangguannya sebelum memilih saringan.` },
      { judul: 'Buang yang lambat',
        isi: `Kurangi dengan rata-rata bergerak yang lebar.` },
      { judul: 'Buang 50 Hz',
        isi: `Gangguan dari listrik rumah.` },
      { judul: 'Tonjolkan yang tajam',
        isi: `Selisih antarcuplikan, lalu dikuadratkan.` },
      { judul: 'Cari puncaknya',
        isi: `Ambang, ditambah jeda minimum antardetak.` }
    ],
    cek: [
      'Laju cuplik lebih dari dua kali frekuensi tertinggi',
      'Saringan tidak menggeser waktu puncak',
      'Ada jeda minimum antardetak',
      'Hasil ditandai kalau sinyalnya buruk'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 23 detak yang dihitung menjadi 46',

  konsep: `
**Bentuk satu detak**

Gelombang P (serambi), QRS (bilik, tajam dan tinggi), lalu T (pemulihan, lebar). T bisa cukup tinggi untuk melewati ambang, dan itulah sumber hitungan dobel.

**Tiga gangguan**

| Gangguan | Asal | Obat |
|---|---|---|
| naik turun pelan | napas dan gerak | kurangi rata-rata lebar |
| 50 Hz | jala-jala listrik | rata-rata tepat satu gelombang |
| bintik acak | otot dan alat | haluskan sedikit |

Pada 250 cuplikan per detik, satu gelombang 50 Hz tepat lima cuplikan. Rata-ratanya nol, jadi gangguannya hilang.

**Pan dan Tompkins**

Rangkaian saring, selisih, kuadrat, rata-rata bergerak, lalu ambang berasal dari makalah mereka tahun 1985. Versi aslinya memakai ambang yang menyesuaikan diri dan mencari ulang kalau ada detak yang terlalu lama tidak muncul. Program di sini versi sederhananya.

**Dari jarak ke angka**

Denyut = 60 / rata-rata jarak. RMSSD mengukur perubahan jarak dari detak ke detak. Karena yang diukur adalah selisih kecil, satu kesalahan deteksi langsung mendominasi.

Program ini berjalan pada sinyal **buatan** yang bersih bentuknya. Sinyal pasien sungguhan jauh lebih beragam.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`x = geser(x, 5)                       # hapus 50 Hz
x = [a - b for a, b in zip(x, geser(x, 151))]
d = [0] + [b - a for a, b in zip(x, x[1:])]
x = geser([v * v for v in d], 31)`,
      penjelasan: `
**Bagian 1**: tanpa derau pun, ambang saja menemukan semua 23 detak **ditambah 23 yang palsu**. Itu gelombang T. Dengan derau tiga kali lipat, cara itu hanya menemukan 14. Setelah disaring: 23 dari 23, dengan satu yang palsu.

**Bagian 2**: menghapus satu detak dari 60 detik rekaman mengubah RMSSD dari 48 menjadi **153 ms**. Orang yang sama tampak tiga kali lebih "beragam".

**Bagian 3**: pada 60 cuplikan per detik, gangguan 50 Hz muncul sebagai 10 Hz. Ia sekarang menyamar di wilayah sinyal jantung, dan tidak ada saringan yang bisa memisahkannya lagi.

**Bagian 4**: pada 25 cuplikan per detik, tinggi puncak terbaca antara 0,19 dan 1,00.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sinyal jantung: membersihkan derau, mencari
# detak, dan kapan alat salah menghitung.
# ============================================
import math
import random

r = random.Random(7)
FS = 250                                   # cuplikan per detik


def ekg(detik=20, derau=1.0, bpm=72):
    """Gelombang buatan: P, QRS, T, ditambah tiga jenis gangguan."""
    n, detak, t = detik * FS, [], .5
    while t < detik - .5:
        detak.append(t)
        t += 60 / bpm * r.gauss(1, .04)
    y = [0.0] * n
    for d in detak:
        for a, geser, lebar in ((.12, -.18, .025), (-.15, -.03, .01),
                                (1.0, 0, .011), (-.25, .03, .01),
                                (.3, .25, .05)):
            for i in range(int((d + geser - .2) * FS),
                           int((d + geser + .2) * FS)):
                if 0 <= i < n:
                    y[i] += a * math.exp(-.5 * ((i / FS - d - geser)
                                                / lebar) ** 2)
    for i in range(n):
        s = i / FS
        y[i] += derau * (.5 * math.sin(2 * math.pi * .3 * s)
                         + .2 * math.sin(2 * math.pi * 50 * s)
                         + r.gauss(0, .05))
    return y, detak


def geser(x, w):
    """Rata-rata bergerak, cepat dengan jumlah berjalan."""
    s, H, h = 0, [], w // 2
    x2 = [x[0]] * h + x + [x[-1]] * h
    for i, v in enumerate(x2):
        s += v
        if i >= w:
            s -= x2[i - w]
        if i >= w - 1:
            H.append(s / w)
    return H[:len(x)]


def cari_detak(y, bersih=True):
    x = y
    if bersih:
        x = geser(x, 5)                    # 5/250 dtk = satu gelombang 50 Hz
        x = [a - b for a, b in zip(x, geser(x, 151))]   # buang naik-turun
        d = [0] + [b - a for a, b in zip(x, x[1:])]
        x = geser([v * v for v in d], 31)  # tajam, positif, rata
    ambang = .35 * sorted(x)[int(.98 * len(x))]
    H, i = [], 0
    while i < len(x):
        if x[i] > ambang:
            j = i
            while j < len(x) and x[j] > ambang:
                j += 1
            k = max(range(i, j), key=lambda k: x[k])
            H.append(k / FS)
            i = max(j, k + int(.25 * FS))  # tidak mungkin secepat itu
        else:
            i += 1
    return H


def nilai(H, D):
    kena = sum(any(abs(h - d) < .1 for h in H) for d in D)
    return kena, len(H) - sum(any(abs(h - d) < .1 for d in D) for h in H)


print("1) Mencari detak")
for d in (0, 1, 3):
    y, D = ekg(derau=d)
    for n, b in (("ambang saja", False), ("disaring dulu", True)):
        k, p = nilai(cari_detak(y, b), D)
        print(f"   derau {d}, {n:<13}: {k:2}/{len(D)} detak,"
              f" palsu {p}")

print("\n2) Dari jarak antardetak")
y, D = ekg(60)
H = cari_detak(y)
RR = [b - a for a, b in zip(H, H[1:])]
print(f"   denyut {60 / (sum(RR) / len(RR)):.0f} per menit,"
      f" jarak {min(RR) * 1000:.0f}-{max(RR) * 1000:.0f} ms")
rm = math.sqrt(sum((b - a) ** 2 for a, b in zip(RR, RR[1:])) / (len(RR) - 1))
print(f"   keragaman (RMSSD) {rm * 1000:.0f} ms")
X = H[:20] + H[21:]
RR = [b - a for a, b in zip(X, X[1:])]
rm = math.sqrt(sum((b - a) ** 2 for a, b in zip(RR, RR[1:])) / (len(RR) - 1))
print(f"   satu detak terlewat: RMSSD {rm * 1000:.0f} ms")

print("\n3) Mencuplik terlalu jarang")
for fs in (250, 60, 45):
    f = min(abs(50 - k * fs) for k in range(3))
    print(f"   {fs:3} cuplikan/dtk: gangguan 50 Hz tampak sebagai {f} Hz")

print("\n4) Puncak QRS sempit, cuplikan jarang meleset")
for fs in (500, 100, 25):
    L = []
    for _ in range(2000):
        g = r.random() / fs
        L.append(max(math.exp(-.5 * ((k / fs - g) / .011) ** 2)
                     for k in range(-1, 3)))
    print(f"   {fs:3}/dtk: tinggi terbaca {min(L):.2f}-{max(L):.2f}"
          " dari 1,00")`
  },

  output: `1) Mencari detak
   derau 0, ambang saja  : 23/23 detak, palsu 23
   derau 0, disaring dulu: 23/23 detak, palsu 0
   derau 1, ambang saja  : 19/23 detak, palsu 33
   derau 1, disaring dulu: 23/23 detak, palsu 0
   derau 3, ambang saja  : 14/23 detak, palsu 32
   derau 3, disaring dulu: 23/23 detak, palsu 1

2) Dari jarak antardetak
   denyut 72 per menit, jarak 764-912 ms
   keragaman (RMSSD) 48 ms
   satu detak terlewat: RMSSD 153 ms

3) Mencuplik terlalu jarang
   250 cuplikan/dtk: gangguan 50 Hz tampak sebagai 50 Hz
    60 cuplikan/dtk: gangguan 50 Hz tampak sebagai 10 Hz
    45 cuplikan/dtk: gangguan 50 Hz tampak sebagai 5 Hz

4) Puncak QRS sempit, cuplikan jarang meleset
   500/dtk: tinggi terbaca 1.00-1.00 dari 1,00
   100/dtk: tinggi terbaca 0.90-1.00 dari 1,00
    25/dtk: tinggi terbaca 0.19-1.00 dari 1,00`,

  proyek: [
    {
      nama: 'Detik yang hilang dari layar timer (aplikasi kelompok Pemrograman Mobile)',
      isi: `Aplikasi pomodoroku bukan alat medis, tetapi ia melakukan hal yang sama: **mencuplik** waktu, lalu menampilkannya. Ia membaca jam setiap 250 ms, padahal yang ditampilkan hanya detik. Dulu kukira itu boros.

Untuk catatan ini kucoba dua laju, dengan anggapan setiap detak terlambat acak 0–40 ms, selama satu sesi 25 menit:

| Membaca setiap | Detik yang terlewat di layar |
|---|---|
| 1.000 ms | 29 |
| 250 ms | 0 |

Membaca sekali per detik terdengar pas, tetapi keterlambatan kecil membuat pembacaannya bergeser. Sesekali satu detik penuh jatuh **di antara** dua pembacaan, dan layar melompat dari 14:32 ke 14:30.

Itu masalah yang sama dengan Bagian 4. Kalau yang diamati berubah setiap satu detik, membaca setiap satu detik tidak cukup. Harus lebih rapat, dengan ruang untuk keterlambatan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengambil puncak tertinggi saja',
      kenapa: 'Gelombang T ikut terhitung.',
      benar: 'Cari yang tajam, bukan hanya yang tinggi.'
    },
    {
      salah: 'Menurunkan laju cuplik tanpa menyaring dulu',
      kenapa: 'Gangguan menyamar menjadi sinyal.',
      benar: 'Saring frekuensi tinggi sebelum dikurangi.'
    },
    {
      salah: 'Melaporkan HRV tanpa memeriksa detaknya',
      kenapa: 'Satu detak yang salah menguasai hasilnya.',
      benar: 'Buang jarak yang tidak masuk akal, lalu sebutkan jumlahnya.'
    },
    {
      salah: 'Menampilkan angka saat elektrodanya lepas',
      kenapa: 'Angka palsu lebih berbahaya daripada kosong.',
      benar: 'Tampilkan "sinyal buruk".'
    }
  ],

  analogi: `Mencari nama temanmu di rekaman pesta. Kamu tidak menaikkan volume, karena musiknya ikut keras. Kamu mengecilkan nada bas, mengecilkan desis, lalu mendengarkan bunyi yang mirip suara orang.`,

  latihan: [
    'Ubah lebar rata-rata dari 5 menjadi 7. Apa yang terjadi dengan 50 Hz?',
    'Hapus jeda minimum 0,25 detik dan hitung ulang detak palsunya.',
    'Hitung frekuensi samaran 50 Hz pada 80 cuplikan per detik.',
    'Unduh satu rekaman dari PhysioNet dan bandingkan dengan penandanya.'
  ],
  kunci: [
    {
      petunjuk: 'Rata-rata hanya menghapus gelombang yang panjangnya tepat habis. Pada 250 cuplikan per detik, satu gelombang 50 Hz berapa cuplikan?',
      bahasa: 'python',
      kode: `import math
def sisa(w, f, fs=250):                                                 # berapa bagian gelombang f yang lolos rata-rata w cuplikan
    H = [sum(math.sin(2 * math.pi * f * (i + j) / fs) for j in range(w)) / w for i in range(2000)]; return max(map(abs, H)) / max(abs(math.sin(2 * math.pi * f * i / fs)) for i in range(2000))
print("lebar   50 Hz tersisa   60 Hz tersisa   10 Hz tersisa (bagian dari QRS)")
for w in (3, 5, 7, 10): print(f"{w:>5} {sisa(w, 50):>14.0%} {sisa(w, 60):>15.0%} {sisa(w, 10):>15.0%}")`,
      keluaran: `lebar   50 Hz tersisa   60 Hz tersisa   10 Hz tersisa (bagian dari QRS)
    3            54%             38%             98%
    5             0%             17%             94%
    7            23%             18%             88%
   10             0%             14%             76%`,
      catatan: `**Hampir seperempat gangguan 50 Hz lolos,** padahal rata-ratanya lebih lebar. Tujuh cuplikan adalah satu gelombang lebih dua cuplikan, dan kelebihan itu tidak punya pasangan untuk saling menghapus.

**Lebar 5 dan 10 sama-sama menghapus 50 Hz,** karena keduanya kelipatan satu gelombang. Tetapi yang 10 juga menumpulkan sinyal jantungnya.

**Di negara yang listriknya 60 Hz, lebar 5 tidak lagi tepat.** Alat yang dijual ke banyak negara harus tahu ia sedang berada di mana.

**Pelajarannya:** lebih lebar tidak selalu lebih bersih. Yang penting lebarnya **cocok**.`
    },
    {
      petunjuk: `Ganti \`max(j, k + int(.25 * FS))\` menjadi \`j\` saja, lalu hitung yang palsu di setiap tingkat derau.`,
      bahasa: 'python',
      kode: `import math, random
r = random.Random(7); FS = 250
def ekg(derau, detik=20):
    D, t = [], .5
    while t < detik - .5: D.append(t); t += 60 / 72 * r.gauss(1, .04)
    y = [derau * (.5 * math.sin(.6 * math.pi * i / FS) + .2 * math.sin(100 * math.pi * i / FS) + r.gauss(0, .05)) for i in range(detik * FS)]
    for d in D:
        for a, g, l in ((.12, -.18, .025), (-.15, -.03, .01), (1, 0, .011), (-.25, .03, .01), (.3, .25, .05)):
            for i in range(max(0, int((d + g - .2) * FS)), min(len(y), int((d + g + .2) * FS))): y[i] += a * math.exp(-.5 * ((i / FS - d - g) / l) ** 2)
    return y, D
def rata(x, w): z = [x[0]] * (w // 2) + x + [x[-1]] * (w // 2); return [sum(z[i:i + w]) / w for i in range(len(x))]
def cari(y, jeda):
    x = rata(y, 5); x = [a - b for a, b in zip(x, rata(x, 151))]; x = rata([0] + [(b - a) ** 2 for a, b in zip(x, x[1:])], 31); ambang = .35 * sorted(x)[int(.98 * len(x))]; H, i = [], 0
    while i < len(x):
        if x[i] <= ambang: i += 1; continue
        j = next((j for j in range(i, len(x)) if x[j] <= ambang), len(x)); k = max(range(i, j), key=x.__getitem__); H.append(k / FS); i = max(j, k + int(jeda * FS))
    return H
print("derau   detak   jeda 0,25 dtk (kena/palsu)   tanpa jeda (kena/palsu)")
for d in (0, 1, 3, 5):
    y, D = ekg(d); h = []
    for jeda in (.25, 0): H = cari(y, jeda); kena = sum(any(abs(a - b) < .1 for a in H) for b in D); h.append(f"{kena}/{len(H) - kena}")
    print(f"{d:>5} {len(D):>7} {h[0]:>28} {h[1]:>25}")`,
      keluaran: `derau   detak   jeda 0,25 dtk (kena/palsu)   tanpa jeda (kena/palsu)
    0      23                         23/0                      23/0
    1      23                         23/0                      23/0
    3      23                         23/1                      23/1
    5      23                        20/28                     23/73`,
      catatan: `**Sampai derau 3, jeda itu tidak terasa.** Ia baru berguna saat deraunya besar: satu puncak lebar yang bergerigi naik turun melewati ambang beberapa kali, dan masing-masing dihitung sebagai detak. Di derau 5, yang palsu melonjak dari 28 menjadi 73.

**Jeda juga ada harganya:** di derau 5, tiga detak asli ikut terlewat karena jatuh tepat setelah detak palsu. Tetapi sinyal sekotor itu memang tidak layak dihitung; yang benar adalah berkata "sinyal buruk, periksa elektrodanya".

**Dari mana angka 0,25 detik?** Dari tubuhnya. Setelah berdetak, otot jantung butuh waktu sebelum bisa berdetak lagi. 0,25 detik berarti 240 denyut per menit, batas yang hampir tidak pernah dilewati.

**Inilah pengetahuan bidang di dalam kode.** Tidak ada yang bisa menebaknya hanya dari melihat data yang bersih.`
    },
    {
      petunjuk: 'Frekuensi samaran = jarak 50 ke kelipatan terdekat dari 80.',
      jawab: `- Kelipatan 80: 0, 80, 160, …
- Jarak 50 ke 0: 50. Jarak 50 ke 80: **30**
- Batas yang bisa dibaca (separuh dari 80): 40 Hz
- **Tampak sebagai 30 Hz**`,
      bahasa: 'python',
      kode: `import math
print("cuplikan ke-   50 Hz asli   30 Hz (tanda dibalik)"); [print(f"{k:>12} {math.sin(2 * math.pi * 50 * k / 80):>12.3f} {-math.sin(2 * math.pi * 30 * k / 80):>14.3f}") for k in range(5)]
for fs in (250, 120, 100, 80, 60, 45): print(f"{fs} cuplikan/dtk -> tampak {min(abs(50 - k * fs) for k in range(4))} Hz")`,
      keluaran: `cuplikan ke-   50 Hz asli   30 Hz (tanda dibalik)
           0        0.000         -0.000
           1       -0.707         -0.707
           2        1.000          1.000
           3       -0.707         -0.707
           4        0.000         -0.000
250 cuplikan/dtk -> tampak 50 Hz
120 cuplikan/dtk -> tampak 50 Hz
100 cuplikan/dtk -> tampak 50 Hz
80 cuplikan/dtk -> tampak 30 Hz
60 cuplikan/dtk -> tampak 10 Hz
45 cuplikan/dtk -> tampak 5 Hz`,
      catatan: `**Di titik-titik cuplikannya, kedua gelombang itu sama persis.** Tidak ada program yang bisa membedakannya setelah direkam.

**30 Hz berada di tengah-tengah QRS,** jadi menyaringnya berarti ikut membuang sinyal jantungnya. Karena itu penyaringnya dipasang **sebelum** dicuplik, berupa rangkaian listrik.

**Baris 100 cuplikan per detik punya jebakan sendiri:** 50 Hz tepat di batas. Tergantung saat mulai merekamnya, gangguannya bisa tampak penuh atau tidak tampak sama sekali.`
    },
    {
      petunjuk: 'Rekaman "100" dari MIT-BIH adalah tempat mulai yang biasa. Perhatikan laju cuplikannya, dan pakai jendela toleransi saat mencocokkan.',
      jawab: `**Langkahnya:**

1. Buka PhysioNet, cari "MIT-BIH Arrhythmia Database". Datanya terbuka
2. Unduh rekaman 100: \`.dat\` (sinyal), \`.hea\` (keterangan), \`.atr\` (penanda dari ahli)
3. Baca dengan pustaka \`wfdb\` di Python
4. **Laju cuplikannya 360 per detik,** bukan 250. Semua lebar saringan di programmu harus dihitung ulang. Rekamannya dari Amerika, jadi gangguannya 60 Hz: 360 / 60 = 6 cuplikan
5. Cocokkan hasilmu dengan penandanya memakai fungsi di bawah`,
      bahasa: 'python',
      kode: `def cocok(hasil, penanda, tol=.15):
    """Satu hasil hanya boleh memenuhi satu penanda."""
    hasil, penanda, i, j, kena = sorted(hasil), sorted(penanda), 0, 0, 0
    while i < len(hasil) and j < len(penanda):
        if abs(hasil[i] - penanda[j]) <= tol: kena += 1; i += 1; j += 1
        elif hasil[i] < penanda[j]: i += 1
        else: j += 1
    return {"kena": kena, "terlewat": len(penanda) - kena, "palsu": len(hasil) - kena, "peka": f"{kena / len(penanda):.0%}", "tepat": f"{kena / len(hasil):.0%}"}
P = [.8, 1.6, 2.4, 3.2, 4.0]; print("bagus      :", cocok([.82, 1.61, 2.38, 3.22, 4.01], P)); print("dobel      :", cocok([.82, .90, 1.61, 2.38, 3.22, 4.01], P)); print("satu lepas :", cocok([.82, 1.61, 3.22, 4.01], P))`,
      keluaran: `bagus      : {'kena': 5, 'terlewat': 0, 'palsu': 0, 'peka': '100%', 'tepat': '100%'}
dobel      : {'kena': 5, 'terlewat': 0, 'palsu': 1, 'peka': '100%', 'tepat': '83%'}
satu lepas : {'kena': 4, 'terlewat': 1, 'palsu': 0, 'peka': '80%', 'tepat': '100%'}`,
      catatan: `**Aturan "satu hasil untuk satu penanda" itu penting.** Fungsi di program halaman ini tidak memeriksanya, jadi detak yang terhitung dua kali di dekat penanda yang sama dianggap benar dua-duanya.

**Jangan kaget kalau hasilnya jauh lebih buruk** daripada di sinyal buatan. Coba juga rekaman yang sulit. Di sana ada detak yang bentuknya memang tidak normal, dan justru itulah yang paling penting ditemukan.

**Program unduhannya tidak dijalankan di sini,** hanya fungsi pencocoknya.`
    }
  ]
});

TOPICS.push({
  id: 'med-citra',
  judul: 'Citra Medis: DICOM, Jendela & Penilaian',
  kategori: 'med',
  tag: ['dicom', 'hounsfield', 'windowing', 'dice', 'segmentasi', 'ct scan', 'kebocoran data'],
  ringkas: 'Citra medis bukan foto biasa: angkanya punya arti fisik, berkasnya membawa identitas pasien, dan akurasi 98% bisa berarti nol.',

  fungsi: `**Menampilkan, mengukur, dan menilai citra medis tanpa menipu diri sendiri.**

Terpakai di:

- **Penampil hasil CT dan MRI** — memilih bagian yang terlihat
- **Pengukuran tumor** — membesar atau mengecil?
- **Model AI radiologi** — pembagian data dan ukuran yang benar
- **Berbagi data penelitian** — menghapus identitas`,

  feynman: {
    inti: `Seorang teman mengirim foto malam hari dan kamarnya gelap total. Kamu menaikkan kecerahannya, dan tiba-tiba tampak kursi serta jendela. Kursinya **sudah ada di berkasnya** sejak awal; layarmu yang tidak menunjukkannya.

Citra CT menyimpan ribuan tingkat, sedangkan layar biasa hanya menampilkan 256. Dokter harus memilih: mau melihat paru atau tulang?

Pilihan itu disebut jendela. Citra yang sama, jendela yang berbeda, penyakit yang berbeda pula yang tampak.`,
    istilah: [
      { awam: 'format berkas dan pertukaran citra medis', teknis: 'DICOM' },
      { awam: 'skala kepadatan di CT, air = 0', teknis: 'Hounsfield unit (HU)' },
      { awam: 'rentang nilai yang ditampilkan', teknis: 'windowing (level dan width)' },
      { awam: 'seberapa tumpang tindih dua daerah', teknis: 'koefisien Dice' },
      { awam: 'gambar pasien yang sama di latih dan uji', teknis: 'data leakage' }
    ],
    uji: [
      'Kenapa menebak "tidak ada tumor" bisa 98% akurat?',
      'Kenapa pembagian acak per gambar menipu?',
      'Kenapa menghapus nama pasien dari berkas belum cukup?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menampilkan citra dengan jendela yang tepat, menilai segmentasi dengan Dice, dan membagi data per pasien.',
    alat: ['3D Slicer', 'Pustaka `pydicom`', 'Python'],
    langkah: [
      { judul: 'Baca keterangannya',
        isi: `Jarak piksel, tebal irisan, dan jenis alat.` },
      { judul: 'Pilih jendelanya',
        isi: `Sesuai jaringan yang ingin dilihat.` },
      { judul: 'Bagi data per pasien',
        isi: `Sebelum apa pun yang lain.` },
      { judul: 'Nilai dengan tumpang tindih',
        isi: `Dice atau IoU, dilaporkan per kasus.` },
      { judul: 'Bersihkan identitas',
        isi: `Di keterangan dan di gambarnya sendiri.` }
    ],
    cek: [
      'Ukuran dinyatakan dalam milimeter',
      'Tidak ada pasien yang sama di latih dan uji',
      'Penilaian tidak memakai akurasi piksel',
      'Tulisan di dalam gambar sudah diperiksa'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — model yang tidak menandai apa pun dan mendapat nilai 98',

  konsep: `
**Hounsfield**

Udara −1.000, air 0, tulang ratusan ke atas. Skala ini sama di semua alat CT yang terkalibrasi, jadi angka bisa dibandingkan antarrumah sakit. MRI **tidak** punya skala seperti itu; terang di satu alat belum tentu sama di alat lain.

**Jendela**

Tengah dan lebar menentukan bagian yang dipetakan ke 0–255. Yang di bawahnya hitam, yang di atasnya putih. Jendela sempit membuat perbedaan kecil terlihat, dengan mengorbankan sisanya.

**Menilai segmentasi**

| Ukuran | Kekuatan | Kelemahan |
|---|---|---|
| akurasi piksel | mudah | dikuasai latar belakang |
| Dice, IoU | melihat tumpang tindih | kejam pada benda kecil |
| jarak tepi | melihat bentuk | peka terhadap satu titik nyasar |

Teknik segmentasinya sendiri ada di Pengolahan Citra Digital.

**Kebocoran pasien**

Satu pasien punya puluhan irisan yang mirip. Kalau sebagian masuk data latih dan sebagian data uji, model cukup **mengenali orangnya**. Nilainya tinggi, lalu runtuh pada pasien baru.

**DICOM dan privasi**

Berkasnya berisi nama, nomor, tanggal, dan rumah sakit. Selain itu, sebagian alat mencetak nama langsung di gambarnya, dan potongan kepala bisa disusun menjadi wajah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`v = (hu - (tengah - lebar / 2)) / lebar * 255
return round(min(255, max(0, v)))`,
      penjelasan: `
**Bagian 1**: dengan rentang penuh, otot dan hati berbeda **satu** tingkat (67 dan 68), jadi tidak terlihat. Jendela jaringan lunak menjadikannya 134 dan 140, sementara paru menjadi hitam total.

**Bagian 2**: tidak menandai apa pun mendapat akurasi 98,0% dan Dice 0. Bergeser dua piksel menurunkan Dice ke 0,75 untuk tumor besar, dan **0,38** untuk tumor kecil. Kesalahannya sama, nilainya jauh berbeda.

**Bagian 3**: gambar yang sama berarti 5,5 mm atau 8,8 mm, tergantung jarak pikselnya.

**Bagian 4**: pembagian acak memberi **100%**. Dibagi per pasien, 60%, tidak jauh dari menebak. Data dan modelnya tidak berubah sama sekali.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Citra medis: 4.000 tingkat abu-abu di layar
# 256, mengukur tumor, dan akurasi yang menipu.
# ============================================
import random

r = random.Random(2)
print("1) Jendela: bagian mana yang mau dilihat?")
HU = {"udara": -1000, "paru": -700, "lemak": -100, "air": 0,
      "otot": 50, "hati": 60, "tulang": 700}


def jendela(hu, tengah, lebar):
    v = (hu - (tengah - lebar / 2)) / lebar * 255
    return round(min(255, max(0, v)))


for n, t, l in (("seluruh rentang", 1000, 4000), ("jaringan lunak", 40, 400),
                ("paru", -600, 1500)):
    print(f"   {n:<16}", {k: jendela(v, t, l) for k, v in HU.items()})

print("\n2) Menilai segmentasi")
N = 64


def bulat(cx, cy, R):
    return {(x, y) for x in range(N) for y in range(N)
            if (x - cx) ** 2 + (y - cy) ** 2 <= R * R}


asli = bulat(30, 32, 5)
TEBAK = {"tidak menandai apa pun": set(),
         "bergeser 2 piksel": bulat(32, 32, 5),
         "terlalu besar": bulat(30, 32, 7), "pas": bulat(30, 32, 5)}
for n, T in TEBAK.items():
    ak = 1 - len(asli ^ T) / N ** 2
    dice = 2 * len(asli & T) / (len(asli) + len(T))
    iou = len(asli & T) / len(asli | T)
    print(f"   {n:<23}: akurasi piksel {ak:.1%}, Dice {dice:.2f},"
          f" IoU {iou:.2f}")
a, b = bulat(30, 32, 2), bulat(32, 32, 2)
print("   geser 2 piksel, tumor kecil (jari-jari 2):",
      f"Dice {len(a & b) / len(a):.2f}")

print("\n3) Dari piksel ke milimeter")
for jarak in (.5, .8, None):
    if jarak is None:
        print("   tanpa keterangan jarak piksel: tidak bisa diukur")
    else:
        print(f"   {jarak} mm per piksel: garis tengah"
              f" {11 * jarak:.1f} mm, luas {len(asli) * jarak ** 2:.0f} mm2")

print("\n4) Pasien yang sama di latih dan uji")


def data():
    """Tiap pasien punya 'sidik jari' sendiri; tanda sakitnya lemah."""
    D = []
    for p in range(60):
        sakit = p % 2
        jari = [r.gauss(0, 1) for _ in range(12)]
        for _ in range(8):
            D.append((p, sakit, [j + r.gauss(0, .3) + (.4 * sakit if i < 2
                                                       else 0)
                                 for i, j in enumerate(jari)]))
    return D


def terdekat(latih, x):
    return min(latih, key=lambda d: sum((a - b) ** 2
                                        for a, b in zip(d[2], x)))[1]


D = data()
acak = D[:]
r.shuffle(acak)
B = {"acak per gambar": (acak[96:], acak[:96]),
     "per pasien": ([d for d in D if d[0] >= 12],
                    [d for d in D if d[0] < 12])}
for n, (L, U) in B.items():
    print(f"   {n:<16}: benar"
          f" {sum(terdekat(L, x) == y for _, y, x in U) / len(U):.0%}")

print("\n5) Nama pasien ikut di dalam berkas")
TAG = {"PatientName": "ANI", "PatientID": "RM-88", "StudyDate": "20260304",
       "Modality": "CT", "PixelSpacing": (.7, .7), "InstitutionName": "RS X",
       "SliceThickness": 1.5}
BUANG = {"PatientName", "PatientID", "InstitutionName"}
bersih = {k: v for k, v in TAG.items() if k not in BUANG}
bersih["StudyDate"] = "2026"
print("   dikirim untuk penelitian:", bersih)
print("   tulisan yang tercetak di gambarnya: harus diperiksa sendiri")`
  },

  output: `1) Jendela: bagian mana yang mau dilihat?
   seluruh rentang  {'udara': 0, 'paru': 19, 'lemak': 57, 'air': 64, 'otot': 67, 'hati': 68, 'tulang': 108}
   jaringan lunak   {'udara': 0, 'paru': 0, 'lemak': 38, 'air': 102, 'otot': 134, 'hati': 140, 'tulang': 255}
   paru             {'udara': 60, 'paru': 110, 'lemak': 212, 'air': 230, 'otot': 238, 'hati': 240, 'tulang': 255}

2) Menilai segmentasi
   tidak menandai apa pun : akurasi piksel 98.0%, Dice 0.00, IoU 0.00
   bergeser 2 piksel      : akurasi piksel 99.0%, Dice 0.75, IoU 0.60
   terlalu besar          : akurasi piksel 98.3%, Dice 0.70, IoU 0.54
   pas                    : akurasi piksel 100.0%, Dice 1.00, IoU 1.00
   geser 2 piksel, tumor kecil (jari-jari 2): Dice 0.38

3) Dari piksel ke milimeter
   0.5 mm per piksel: garis tengah 5.5 mm, luas 20 mm2
   0.8 mm per piksel: garis tengah 8.8 mm, luas 52 mm2
   tanpa keterangan jarak piksel: tidak bisa diukur

4) Pasien yang sama di latih dan uji
   acak per gambar : benar 100%
   per pasien      : benar 60%

5) Nama pasien ikut di dalam berkas
   dikirim untuk penelitian: {'StudyDate': '2026', 'Modality': 'CT', 'PixelSpacing': (0.7, 0.7), 'SliceThickness': 1.5}
   tulisan yang tercetak di gambarnya: harus diperiksa sendiri`,

  proyek: [
    {
      nama: 'Dari 100% menjadi 35% (dataset gambar tangan, praktikum Kecerdasan Buatan)',
      isi: `Di praktikum Kecerdasan Buatan aku melatih CNN pada gambar tangan batu-gunting-kertas. Nama berkasnya, seperti \`paper01-000\`, menunjukkan bahwa gambarnya berurutan dari beberapa **tangan** yang sama. Untuk catatan ini kuuji kebocorannya dengan cara paling polos: mencari gambar latih yang paling mirip, pada gambar yang dikecilkan ke 24 × 24.

| Cara membagi 2.520 gambar latih | Benar |
|---|---|
| acak per gambar | **100%** |
| satu tangan disisihkan penuh | **35%** |
| folder uji bawaan dataset | 37% |

Menebak asal-asalan saja mendapat 33%. Jadi cara ini **tidak belajar apa-apa** tentang batu, gunting, atau kertas. Ia hanya menemukan foto tangan yang sama sepersekian detik sebelumnya, dan pembagian acak memberinya nilai sempurna.

Dataset ini untungnya sudah memisahkan folder ujinya. Kalau aku menggabungkan semuanya lalu membagi acak, aku akan melaporkan 100% dengan bangga.

Ganti kata "tangan" dengan "pasien", dan itulah kesalahan yang membuat model medis tampak hebat di makalah lalu gagal di rumah sakit.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membagi data per gambar',
      kenapa: 'Model mengenali pasiennya, bukan penyakitnya.',
      benar: 'Bagi per pasien, lebih baik lagi per rumah sakit.'
    },
    {
      salah: 'Menilai dengan akurasi piksel',
      kenapa: 'Latar belakang menutupi kegagalan.',
      benar: 'Pakai Dice dan laporkan sebarannya.'
    },
    {
      salah: 'Mengukur dalam piksel',
      kenapa: 'Tidak bisa dibandingkan antaralat.',
      benar: 'Kalikan dengan jarak piksel.'
    },
    {
      salah: 'Hanya menghapus nama di keterangan',
      kenapa: 'Namanya bisa tercetak di gambar.',
      benar: 'Periksa gambarnya juga.'
    }
  ],

  analogi: `Ujian dengan soal bocor. Kalau soal latihannya sama persis dengan soal ujian, nilai 100 hanya membuktikan ingatan. Yang ingin kamu tahu adalah apakah ia bisa mengerjakan soal yang belum pernah dilihatnya.`,

  latihan: [
    'Hitung nilai layar untuk hati dengan tengah 60 dan lebar 150.',
    'Hitung Dice dan IoU untuk dua kotak 4 × 4 yang bergeser satu kolom.',
    'Periksa datasetmu: adakah kelompok yang bocor (orang, tempat, hari)?',
    'Tulis daftar keterangan DICOM yang harus dihapus sebelum berbagi.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung batas bawah jendelanya dulu: tengah dikurangi separuh lebar.',
      jawab: `- Batas bawah: 60 − 75 = −15. Batas atas: 60 + 75 = 135
- Hati = 60 → (60 − (−15)) / 150 = 0,5
- 0,5 × 255 = 127,5 → **128**, abu-abu tepat di tengah`,
      bahasa: 'python',
      kode: `def jendela(hu, t, l): return round(min(255, max(0, (hu - (t - l / 2)) / l * 255)))
for ket, t, l in (("tengah 60, lebar 150", 60, 150), ("jaringan lunak (40, 400)", 40, 400), ("sangat sempit (60, 40)", 60, 40)): print(f"{ket:<25}", {n: jendela(h, t, l) for n, h in (("lemak", -100), ("air", 0), ("otot", 50), ("hati", 60), ("hati, bercak", 45), ("tulang", 700))})`,
      keluaran: `tengah 60, lebar 150      {'lemak': 0, 'air': 26, 'otot': 110, 'hati': 128, 'hati, bercak': 102, 'tulang': 255}
jaringan lunak (40, 400)  {'lemak': 38, 'air': 102, 'otot': 134, 'hati': 140, 'hati, bercak': 131, 'tulang': 255}
sangat sempit (60, 40)    {'lemak': 0, 'air': 0, 'otot': 64, 'hati': 128, 'hati, bercak': 32, 'tulang': 255}`,
      catatan: `**Bandingkan "hati" dengan "bercak"** yang hanya 15 satuan lebih gelap. Di jendela jaringan lunak yang lebar, bedanya 9 tingkat abu-abu dan nyaris tidak terlihat. Di jendela hati, bedanya 26.

**Semakin sempit, semakin jelas bedanya, dan semakin banyak yang hilang.** Di jendela paling sempit, lemak, air, dan tulang menjadi hitam atau putih polos.

**Data aslinya tidak berubah.** Radiolog menggeser jendelanya bolak-balik pada gambar yang sama. Karena itu aplikasimu harus menyimpan nilai aslinya, bukan gambar 8 bit hasil jendela.`
    },
    {
      petunjuk: 'Gambar dua kotak itu di kertas berpetak. Berapa petak yang ditutupi keduanya?',
      jawab: `- Masing-masing 16 petak
- Yang sama: 4 baris × 3 kolom = 12
- Gabungannya: 16 + 16 − 12 = 20
- **Dice = 2 × 12 / 32 = 0,75**
- **IoU = 12 / 20 = 0,60**`,
      bahasa: 'python',
      kode: `def kotak(x, n): return {(x + i, j) for i in range(n) for j in range(n)}
def nilai(A, B): s = len(A & B); return 2 * s / (len(A) + len(B)), s / len(A | B)
for n in (2, 4, 8, 16, 32): d, i = nilai(kotak(0, n), kotak(1, n)); print(f"kotak {n:>2}x{n:<2} bergeser 1: Dice {d:.2f}, IoU {i:.2f}, Dice dari IoU: {2 * i / (1 + i):.2f}")`,
      keluaran: `kotak  2x2  bergeser 1: Dice 0.50, IoU 0.33, Dice dari IoU: 0.50
kotak  4x4  bergeser 1: Dice 0.75, IoU 0.60, Dice dari IoU: 0.75
kotak  8x8  bergeser 1: Dice 0.88, IoU 0.78, Dice dari IoU: 0.88
kotak 16x16 bergeser 1: Dice 0.94, IoU 0.88, Dice dari IoU: 0.94
kotak 32x32 bergeser 1: Dice 0.97, IoU 0.94, Dice dari IoU: 0.97`,
      catatan: `**Keduanya selalu bisa saling dihitung:** Dice = 2 × IoU / (1 + IoU). Jadi tidak perlu melaporkan dua-duanya, tetapi **harus** menyebut yang mana. Dice selalu tampak lebih besar.

**Geser satu petak yang sama menghukum kotak kecil jauh lebih berat.** Tumor kecil dengan Dice 0,5 mungkin hanya meleset satu piksel. Untuk benda kecil, laporkan juga jarak tepinya dalam milimeter.`
    },
    {
      petunjuk: 'Cari kolom yang nilainya berulang di beberapa baris. Lalu tanyakan: apakah nilai yang sama ada di data latih **dan** data uji?',
      bahasa: 'python',
      kode: `import random
r = random.Random(3); D = [{"orang": f"o{i // 5}", "tempat": f"t{i // 25 % 4}", "hari": f"h{i % 7}", "alat": f"a{r.randrange(2)}"} for i in range(200)]
def bocor(L, U, kol): a, b = {d[kol] for d in L}, {d[kol] for d in U}; return f"{sum(d[kol] in a for d in U) / len(U):.0%} baris uji ({len(a & b)} dari {len(b)} nilai)"
A = D[:]; r.shuffle(A); orang = sorted({d["orang"] for d in D}); r.shuffle(orang); uji = set(orang[:8])
for ket, L, U in (("acak per baris", A[40:], A[:40]), ("per orang", [d for d in D if d["orang"] not in uji], [d for d in D if d["orang"] in uji])): print(ket); [print(f"   {k:<7} juga ada di latih: {bocor(L, U, k)}") for k in ("orang", "tempat", "hari", "alat")]`,
      keluaran: `acak per baris
   orang   juga ada di latih: 100% baris uji (28 dari 28 nilai)
   tempat  juga ada di latih: 100% baris uji (4 dari 4 nilai)
   hari    juga ada di latih: 100% baris uji (7 dari 7 nilai)
   alat    juga ada di latih: 100% baris uji (2 dari 2 nilai)
per orang
   orang   juga ada di latih: 0% baris uji (0 dari 8 nilai)
   tempat  juga ada di latih: 100% baris uji (4 dari 4 nilai)
   hari    juga ada di latih: 100% baris uji (7 dari 7 nilai)
   alat    juga ada di latih: 100% baris uji (2 dari 2 nilai)`,
      catatan: `**Tidak semua yang tumpang tindih adalah kebocoran.** Tanyakan: "Saat dipakai sungguhan, apakah nilai ini akan baru?"

| Kelompok | Masalah kalau tumpang tindih? |
|---|---|
| orang | hampir selalu, karena penggunanya orang baru |
| tempat | ya, kalau mau dipakai di tempat lain |
| hari | ya, kalau foto sehari dibuat dengan cahaya yang sama |
| alat | tergantung; kalau alatnya akan tetap sama, tidak |

**Contoh di luar kedokteran:** foto buah yang diambil beruntun dari buah yang sama, atau kalimat dari penulis yang sama.

**Perbaikannya selalu sama:** bagi menurut **kelompoknya**, bukan menurut barisnya. Nilainya akan turun, dan angka yang turun itulah yang jujur.`
    },
    {
      petunjuk: 'Bagi menjadi tiga: yang menyebut orangnya, yang menyebut tempat dan waktunya, dan yang tersembunyi di dalam gambarnya.',
      jawab: `| Kelompok | Keterangan | Tindakan |
|---|---|---|
| **orangnya** | PatientName, PatientID, PatientBirthDate, PatientAddress, OtherPatientIDs | hapus; ganti dengan nomor penelitian |
| **tempatnya** | InstitutionName, InstitutionAddress, ReferringPhysicianName, OperatorsName, StationName | hapus |
| **waktunya** | StudyDate, SeriesDate, AcquisitionDate, dan jamnya | geser semuanya dengan jumlah hari acak yang sama per pasien |
| **nomor unik** | StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, AccessionNumber | ganti, tetapi tetap konsisten antarberkas |
| **teks bebas** | StudyDescription, PatientComments | baca atau hapus; orang menulis apa saja di sana |
| **tag pribadi pembuat alat** | nomor kelompok ganjil | hapus semuanya |

**Yang harus tetap ada:** PixelSpacing, SliceThickness, Modality, RescaleSlope, RescaleIntercept. Tanpa itu gambarnya tidak bisa diukur.

**Kenapa tanggalnya digeser, bukan dihapus?** Jarak antara dua pemeriksaan sering dibutuhkan peneliti.

**Di dalam gambarnya:** tulisan yang tercetak, terutama di USG, dan bentuk wajah di potongan kepala.

**Gunakan daftar resminya.** Standar DICOM punya lampiran khusus tentang ini, jauh lebih panjang daripada tabel di atas. Lebih aman lagi: simpan hanya tag yang **diizinkan**, dan buang semua yang lain.`
    }
  ]
});

TOPICS.push({
  id: 'med-telemedisin',
  judul: 'Telemedisin & Pemantauan Jarak Jauh',
  kategori: 'med',
  tag: ['telemedisin', 'telemedicine', 'store and forward', 'triase', 'pemantauan jarak jauh', 'rujukan', 'konsultasi daring'],
  ringkas: 'Dokter dan pasien di tempat berbeda. Yang perlu dirancang bukan hanya videonya, tetapi kapan sistem harus berkata "datanglah langsung".',

  fungsi: `**Memperluas jangkauan layanan kesehatan tanpa berpura-pura bahwa semua hal bisa diperiksa dari jauh.**

Terpakai di:

- **Daerah tanpa dokter spesialis** — foto dikirim, dibaca di kota
- **Penyakit menahun** — tekanan darah diukur di rumah
- **Konsultasi ringan** — tidak perlu menempuh dua jam perjalanan
- **Layanan pelanggan mana pun** — antrean, prioritas, dan rujukan`,

  feynman: {
    inti: `Ibumu menelepon: "Sup ini kurang apa?" Kamu bisa bertanya bumbunya, melihat fotonya, dan menebak. Tetapi kamu **tidak bisa mencicipinya**.

Kadang tebakanmu cukup. Kadang jawaban terbaikmu adalah, "Minta tetangga mencicipi."

Telemedisin bekerja seperti itu. Bagian tersulitnya bukan membuat videonya jernih, melainkan mengenali dengan cepat pertanyaan yang tidak boleh dijawab lewat telepon.`,
    istilah: [
      { awam: 'kirim data dulu, dibaca belakangan', teknis: 'store-and-forward (asinkron)' },
      { awam: 'tatap muka lewat video saat itu juga', teknis: 'telemedisin sinkron' },
      { awam: 'memilah menurut kegawatan', teknis: 'triase' },
      { awam: 'tanda yang mengharuskan pemeriksaan langsung', teknis: 'red flag' },
      { awam: 'mengukur dari rumah secara berkala', teknis: 'remote patient monitoring' }
    ],
    uji: [
      'Kenapa mengirim foto kadang lebih baik daripada video?',
      'Kenapa urutan datang tidak cocok untuk pesan kesehatan?',
      'Kenapa data yang berhenti datang tidak boleh dianggap aman?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih cara sinkron atau asinkron, merancang antrean berprioritas, dan menentukan aturan rujukan.',
    alat: ['WebRTC untuk video', 'Lembar kerja untuk antrean', 'Python'],
    langkah: [
      { judul: 'Tentukan yang bisa dari jauh',
        isi: `Tulis juga daftar yang tidak bisa.` },
      { judul: 'Saring di pintu masuk',
        isi: `Tanda bahaya ditanyakan pertama.` },
      { judul: 'Pilih salurannya',
        isi: `Menurut jaringan pasien, bukan jaringan kantormu.` },
      { judul: 'Urutkan menurut gawat',
        isi: `Dengan janji waktu untuk setiap tingkat.` },
      { judul: 'Pantau yang diam',
        isi: `Tidak ada kabar adalah kabar.` }
    ],
    cek: [
      'Tanda bahaya menghentikan percakapan dan merujuk',
      'Layanan tetap berguna di jaringan lambat',
      'Percakapan masuk ke rekam medis',
      'Data yang terhenti menimbulkan peringatan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — pasien gawat yang menunggu 25 menit karena sopan',

  konsep: `
**Dua cara**

| | Asinkron | Sinkron |
|---|---|---|
| Contoh | foto kulit, rontgen, pesan | video, telepon |
| Jaringan | boleh putus-putus | harus stabil |
| Waktu dokter | bisa disusun | terikat jadwal |
| Kelemahan | tidak bisa bertanya balik saat itu | ikut gagal kalau jaringan gagal |

**Prioritas**

Antrean berprioritas tidak menambah dokter. Ia hanya **memindahkan** waktu tunggu dari yang gawat ke yang biasa. Karena itu yang biasa perlu dijaga juga, misalnya dengan batas tunggu paling lama. Hitungan antreannya ada di Analisis Kinerja Sistem.

**Mengukur sendiri**

Satu pengukuran tekanan darah naik turun karena obrolan, kopi, atau tangga. Rata-rata beberapa pengukuran jauh lebih bisa dipercaya. Alat di rumah justru unggul di sini: ia bisa mengukur dua belas kali, sedangkan di klinik hanya sekali.

**Aturan di Indonesia**

Permenkes 20/2019 mengatur telemedisin **antarfasilitas** kesehatan, misalnya puskesmas berkonsultasi ke rumah sakit. Permenkes 24/2022 mewajibkan rekam medis elektronik juga untuk layanan telemedisin. Aturan turunan yang lebih baru sedang disusun; periksa yang berlaku sebelum membangun produk.

**Yang tertinggal**

Orang tanpa ponsel, tanpa sinyal, atau tanpa orang yang membantu justru sering yang paling butuh. Topik Kesenjangan Digital membahasnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if gejala & BAHAYA:
    return "KE IGD SEKARANG"
if "perlu diraba" in gejala:
    return "periksa langsung, tidak bisa dari jauh"
return "bisa dilayani lewat pesan"`,
      penjelasan: `
**Bagian 1**: rontgen 15 MB sampai dalam 4 menit di jaringan 0,5 Mbit per detik. Video di jaringan yang sama tidak bisa dipakai. CT utuh butuh lebih dari satu jam, jadi pilih irisannya dulu.

**Bagian 2**: dengan urutan datang, pasien gawat menunggu rata-rata **25 menit**. Diurutkan menurut kegawatan, 3 menit. Yang biasa naik dari 25 menjadi 35. Dokternya tetap satu.

**Bagian 4**: orang bertekanan 128 disangka tinggi dalam 25% pengukuran tunggal. Dengan rata-rata 12 kali, 1%.

**Bagian 5**: angka terakhir Cici bagus, tetapi umurnya 74 jam. Menampilkan "121" tanpa waktunya akan menenangkan orang yang salah.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Telemedisin: apa yang bisa dilakukan dari
# jauh, dan apa yang tidak boleh dipaksakan.
# (Angka batasnya disederhanakan untuk belajar.)
# ============================================
import heapq
import random

r = random.Random(13)
print("1) Kirim dulu, dilihat nanti, atau tatap muka lewat video?")
KIRIM = {"foto kulit 2 MB": 2, "rontgen 15 MB": 15, "CT 500 lapis 250 MB": 250}
for n, mb in KIRIM.items():
    print(f"   {n:<20}:", {f"{m} Mbit/dtk": f"{mb * 8 / m / 60:.1f} mnt"
                           for m in (.5, 4, 20)})
print("   video dua arah butuh sekitar 1 Mbit/dtk tanpa henti;"
      " di 0,5 Mbit/dtk hanya suara")

print("\n2) Antrean pesan: siapa dibalas dulu?")


def antre(aturan):
    """Satu dokter, 6 menit per pesan. 5% gawat, 25% perlu cepat."""
    q = random.Random(2)
    H = {0: [], 1: [], 2: []}
    P, t, bebas = [], 0.0, 0.0
    datang = []
    for i in range(4000):
        t += q.expovariate(1 / 6.6)
        g = q.choices((0, 1, 2), (5, 25, 70))[0]
        datang.append((t, g))
    i = 0
    while i < len(datang) or P:
        if not P:
            bebas = max(bebas, datang[i][0])
        while i < len(datang) and datang[i][0] <= bebas:
            t, g = datang[i]
            heapq.heappush(P, (g if aturan else 0, t, g))
            i += 1
        _, t, g = heapq.heappop(P)
        H[g].append(bebas - t)
        bebas += q.uniform(3, 9)
    return {n: f"{sum(H[g]) / len(H[g]):.0f} mnt" for g, n in
            enumerate(("gawat", "cepat", "biasa"))}


print("   urut datang :", antre(False))
print("   urut gawat  :", antre(True))

print("\n3) Pertanyaan penyaring: kapan harus dirujuk, bukan dijawab?")
BAHAYA = {"nyeri dada", "sesak napas", "lemah satu sisi", "kejang"}


def saring(gejala, umur):
    if gejala & BAHAYA:
        return "KE IGD SEKARANG, " + ", ".join(sorted(gejala & BAHAYA))
    if "demam" in gejala and umur < .25:
        return "periksa langsung hari ini, bayi di bawah 3 bulan demam"
    if "perlu diraba" in gejala:
        return "periksa langsung, tidak bisa dari jauh"
    return "bisa dilayani lewat pesan"


for g, u in (({"batuk", "pilek"}, 25), ({"nyeri dada", "pilek"}, 50),
             ({"demam"}, .1), ({"nyeri perut", "perlu diraba"}, 30)):
    print(f"   umur {u}, {', '.join(sorted(g))}: {saring(g, u)}")

print("\n4) Memantau tekanan darah dari rumah (batas 135)")


def salah(n, asli):
    """Rata-rata n pengukuran; sekali ukur goyang sekitar 10."""
    H = [sum(r.gauss(asli, 10) for _ in range(n)) / n >= 135
         for _ in range(20000)]
    return sum(h != (asli >= 135) for h in H) / 20000


for n in (1, 3, 12):
    print(f"   {n:2} kali ukur: orang 128 disangka tinggi {salah(n, 128):.0%},"
          f" orang 142 disangka aman {salah(n, 142):.0%}")

print("\n5) Alat yang diam: sehat atau terputus?")
AKHIR = {"Ani": (118, 1), "Budi": (165, 2), "Cici": (121, 74)}
for n, (v, jam) in AKHIR.items():
    print(f"   {n}: {v}, {jam} jam lalu ->",
          "HUBUNGI, data terhenti" if jam > 24 else
          "TINGGI, tinjau" if v >= 160 else "tenang")`
  },

  output: `1) Kirim dulu, dilihat nanti, atau tatap muka lewat video?
   foto kulit 2 MB     : {'0.5 Mbit/dtk': '0.5 mnt', '4 Mbit/dtk': '0.1 mnt', '20 Mbit/dtk': '0.0 mnt'}
   rontgen 15 MB       : {'0.5 Mbit/dtk': '4.0 mnt', '4 Mbit/dtk': '0.5 mnt', '20 Mbit/dtk': '0.1 mnt'}
   CT 500 lapis 250 MB : {'0.5 Mbit/dtk': '66.7 mnt', '4 Mbit/dtk': '8.3 mnt', '20 Mbit/dtk': '1.7 mnt'}
   video dua arah butuh sekitar 1 Mbit/dtk tanpa henti; di 0,5 Mbit/dtk hanya suara

2) Antrean pesan: siapa dibalas dulu?
   urut datang : {'gawat': '25 mnt', 'cepat': '26 mnt', 'biasa': '25 mnt'}
   urut gawat  : {'gawat': '3 mnt', 'cepat': '4 mnt', 'biasa': '35 mnt'}

3) Pertanyaan penyaring: kapan harus dirujuk, bukan dijawab?
   umur 25, batuk, pilek: bisa dilayani lewat pesan
   umur 50, nyeri dada, pilek: KE IGD SEKARANG, nyeri dada
   umur 0.1, demam: periksa langsung hari ini, bayi di bawah 3 bulan demam
   umur 30, nyeri perut, perlu diraba: periksa langsung, tidak bisa dari jauh

4) Memantau tekanan darah dari rumah (batas 135)
    1 kali ukur: orang 128 disangka tinggi 25%, orang 142 disangka aman 24%
    3 kali ukur: orang 128 disangka tinggi 11%, orang 142 disangka aman 11%
   12 kali ukur: orang 128 disangka tinggi 1%, orang 142 disangka aman 1%

5) Alat yang diam: sehat atau terputus?
   Ani: 118, 1 jam lalu -> tenang
   Budi: 165, 2 jam lalu -> TINGGI, tinjau
   Cici: 121, 74 jam lalu -> HUBUNGI, data terhenti`,

  proyek: [
    {
      nama: 'Nomor antrean yang tidak mengenal gawat (sistem klinik, Pemrograman Web II)',
      isi: `Sistem klinik yang kubuat di Pemrograman Web II memberi nomor antrean dengan mengambil nomor terbesar hari itu lalu menambah satu. Jadi urutannya murni urutan datang, persis baris pertama di Bagian 2.

Untuk klinik kecil dengan janji temu, itu adil dan mudah dijelaskan. Tetapi kalau sistem ini kupakai untuk konsultasi jarak jauh, ada dua hal yang hilang.

**Orang di ruang tunggu saling melihat.** Kalau ada yang pucat dan memegang dada, petugas langsung mendahulukannya, apa pun nomornya. Aturan itu tidak pernah tertulis di kodeku karena manusialah yang menjalankannya. Di antrean daring, tidak ada yang melihat. Yang dulu otomatis harus ditulis.

**Nomor tidak menyimpan alasan.** Kutambahkan dua kolom di rancangan baru: tingkat kegawatan dan siapa yang menetapkannya. Urutannya: tingkat dulu, lalu waktu datang.

Ini berlaku lebih luas. Setiap kali layanan tatap muka dipindah ke layar, ada pekerjaan tak terlihat yang ikut hilang. Cara menemukannya: duduk di ruang tunggunya selama satu jam.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengutamakan mutu video',
      kenapa: 'Pasien dengan jaringan lambat tersingkir.',
      benar: 'Sediakan pesan, foto, dan telepon biasa.'
    },
    {
      salah: 'Bertanya tanda bahaya di akhir',
      kenapa: 'Waktu berharga habis untuk mengisi formulir.',
      benar: 'Tanyakan pertama.'
    },
    {
      salah: 'Menampilkan angka tanpa waktunya',
      kenapa: 'Data lama tampak sebagai keadaan sekarang.',
      benar: 'Sebutkan umurnya dan beri peringatan.'
    },
    {
      salah: 'Tidak mencatat ke rekam medis',
      kenapa: 'Dokter berikutnya tidak tahu apa yang sudah disarankan.',
      benar: 'Percakapan menjadi bagian catatan.'
    }
  ],

  analogi: `Montir yang dimintai tolong lewat telepon. "Bunyinya seperti apa? Lampu apa yang menyala?" Montir yang baik sering bisa menebak. Montir yang lebih baik tahu kapan harus berkata, "Matikan mesinnya, jangan dijalankan, aku kirim derek."`,

  latihan: [
    'Tambahkan aturan "yang biasa tidak boleh menunggu lebih dari 60 menit".',
    'Hitung waktu kirim 20 foto 3 MB di jaringan 1 Mbit per detik.',
    'Tulis lima tanda yang harus menghentikan percakapan daring di bidang lain, misalnya listrik rumah.',
    'Rancang tampilan yang membedakan "aman" dari "tidak ada data".'
  ],
  kunci: [
    {
      petunjuk: 'Sebelum mengambil pesan berikutnya, periksa: adakah pesan biasa yang sudah menunggu terlalu lama?',
      bahasa: 'python',
      kode: `import random
def antre(batas, n=4000):
    q = random.Random(2); D, t = [], 0.0
    for _ in range(n): t += q.expovariate(1 / 6.6); D.append((t, q.choices((0, 1, 2), (5, 25, 70))[0]))
    i, tunggu, bebas, H = 0, [], 0.0, {0: [], 1: [], 2: []}
    while i < n or tunggu:
        if not tunggu: bebas = max(bebas, D[i][0])
        while i < n and D[i][0] <= bebas: tunggu.append(D[i]); i += 1
        def nomor(x): g = x[1]; return (0 if g == 0 else 1 if g == 1 else .5 if bebas - x[0] > batas else 2, x[0])   # biasa yang kelamaan naik di atas "cepat"
        x = min(tunggu, key=nomor); tunggu.remove(x); H[x[1]].append(bebas - x[0]); bebas += q.uniform(3, 9)
    return H
print("batas tunggu biasa   gawat rata/terlama   cepat rata/terlama   biasa rata/terlama   biasa > 60 mnt")
for b in (10 ** 9, 60, 45): H = antre(b); print(f"{'tidak ada' if b > 9999 else str(b) + ' menit':>18}" + "".join(f"{sum(L) / len(L):>14.0f} / {max(L):<4.0f}" for L in H.values()) + f"{sum(x > 60 for x in H[2]) / len(H[2]):>12.0%}")`,
      keluaran: `batas tunggu biasa   gawat rata/terlama   cepat rata/terlama   biasa rata/terlama   biasa > 60 mnt
         tidak ada             3 / 9                4 / 22              35 / 169          22%
          60 menit             3 / 9               15 / 242             31 / 106          22%
          45 menit             3 / 9               22 / 265             28 / 100           6%`,
      catatan: `**Yang gawat tetap paling depan,** jadi tidak terpengaruh. Yang membayar adalah golongan "cepat": tunggu terlamanya melonjak dari 22 menit menjadi sekitar empat jam. Saat ramai, selalu ada yang biasa yang kelamaan, dan mereka terus mendahului.

**Dengan batas 60, yang biasa menunggu lebih dari 60 menit tetap 22%.** Aturannya baru bekerja **setelah** batasnya lewat. Yang turun hanya kejadian terburuknya. Kalau janjinya 60 menit, dahulukan mulai menit ke-45.

**Aturan yang lebih adil:** golongan "cepat" juga diberi batasnya sendiri, misalnya 20 menit, lalu dahulukan siapa yang paling dekat dengan batasnya. Itu aturan "batas waktu terdekat" di topik Layanan pada CRM.

**Kalau ini sering terjadi, masalahnya bukan aturannya, melainkan dokternya kurang.** Tidak ada urutan yang bisa menciptakan waktu.

**Beri tahu pasiennya perkiraan tunggunya.** Menunggu 50 menit yang sudah diberitahukan jauh lebih ringan daripada 30 menit tanpa kabar.`
    },
    {
      petunjuk: 'Ubah megabyte menjadi megabit dulu: dikali 8.',
      jawab: `- 20 × 3 MB = 60 MB
- 60 × 8 = 480 megabit
- 480 / 1 = 480 detik = **8 menit**`,
      bahasa: 'python',
      kode: `def kirim(n, mb, mbit): return n * mb * 8 / mbit / 60
print(f"apa adanya: {kirim(20, 3, 1):.1f} menit"); print(f"dikecilkan menjadi 0,4 MB: {kirim(20, .4, 1):.1f} menit"); print(f"jaringan hanya memberi 70% dari janjinya: {kirim(20, 3, .7):.1f} menit")
import random; r = random.Random(1)
def putus(sekaligus, p=.002):                                        # peluang putus tiap detik
    H = []
    for _ in range(3000):
        t = 0
        for potong in ([480] if sekaligus else [24] * 20):
            while True:
                k = next((s for s in range(potong) if r.random() < p), None); t += potong if k is None else k
                if k is None: break
        H.append(t / 60)
    return sum(H) / 3000
print(f"jaringan sesekali putus: sekaligus {putus(True):.0f} menit, satu per satu {putus(False):.1f} menit")`,
      keluaran: `apa adanya: 8.0 menit
dikecilkan menjadi 0,4 MB: 1.1 menit
jaringan hanya memberi 70% dari janjinya: 11.4 menit
jaringan sesekali putus: sekaligus 14 menit, satu per satu 8.2 menit`,
      catatan: `**Kesalahan yang paling sering: menjawab satu menit,** karena lupa bahwa kecepatan jaringan dihitung dalam bit, sedangkan berkas dalam byte.

**Kirim satu per satu, bukan sekaligus.** Kalau putus di tengah, yang diulang hanya satu foto.

**Mengecilkan foto adalah penghematan terbesar,** tetapi untuk foto kulit atau luka, tanyakan dulu ke dokternya seberapa kecil yang masih terbaca. Simpan yang aslinya di ponsel.`
    },
    {
      petunjuk: 'Pikirkan keadaan yang kalau dibiarkan beberapa menit saja bisa mencelakakan orang. Untuk setiap tanda, tulis juga kalimat penggantinya.',
      jawab: `**Bidang: bantuan daring untuk listrik rumah.**

| Tanda | Yang harus dikatakan |
|---|---|
| bau hangus atau asap dari stopkontak | "Matikan sakelar utama sekarang, keluar kalau ada asap. Hubungi pemadam." |
| ada orang tersengat | "Jangan disentuh. Matikan listriknya dulu. Hubungi ambulans." |
| air masuk ke panel atau stopkontak | "Jangan menyentuh panelnya. Hubungi petugas listrik." |
| panel berbunyi mendesis atau panas | "Menjauh, matikan dari luar kalau bisa." |
| orangnya berkata akan membuka panel sendiri sambil menunggu petunjuk | "Berhenti. Ini harus dikerjakan teknisi." |

**Tiga hal yang membuat daftar seperti ini bekerja:**

- **Ditanyakan di awal,** bukan menunggu disebut. Orang yang panik sering menulis "lampu kamar mati", tanpa menyebut bau hangus
- **Tindakannya lebih dulu, alasannya belakangan**
- **Percakapannya benar-benar berhenti.** Jangan menulis peringatan lalu melanjutkan dengan "coba periksa sekringnya"

**Aturan yang sama untuk chatbot apa pun:** tentukan kapan ia harus menyerahkan ke manusia, sebelum menentukan apa yang bisa dijawabnya.`
    },
    {
      petunjuk: '"Tidak ada kabar" harus punya bentuk, warna, dan kalimatnya sendiri. Jangan diam, dan jangan hijau.',
      bahasa: 'teks',
      kode: ` +------------------------------------------------------------------+
 |  PERLU DILIHAT (2)                                               |
 |  [!] Budi     165/98   2 jam lalu    TINGGI        [Hubungi]     |
 |  [?] Cici     ---      3 hari lalu   TIDAK ADA DATA [Hubungi]    |
 |               terakhir 121/80, Senin pagi. Alat mungkin mati     |
 +------------------------------------------------------------------+
 |  TENANG (1)                                                      |
 |  [v] Ani      118/76   1 jam lalu    dalam batas                 |
 +------------------------------------------------------------------+
   Diperbarui 08.15. Sambungan ke server: baik`,
      catatan: `**Yang disengaja di rancangan ini:**

- **Angka terakhir Cici tidak ditampilkan sebagai angka sekarang.** Ia ditulis kecil, dengan harinya. Angka 121 yang besar akan membuat orang mengira ia baik-baik saja
- **Tiga lambang yang berbeda,** bukan hanya warna, supaya terbaca oleh orang buta warna
- **"Tidak ada data" masuk ke kelompok yang perlu dilihat,** bukan ditaruh paling bawah
- **Baris paling bawah** membedakan "alat Cici yang diam" dari "seluruh sistem kita yang terputus"

**Uji dengan satu pertanyaan:** cabut internetnya, lalu tanya temanmu apakah semua pasien baik-baik saja. Kalau ia menjawab "ya", rancangannya gagal.`
    }
  ]
});

TOPICS.push({
  id: 'med-bioinformatika',
  judul: 'Bioinformatika & Model Penyebaran Penyakit',
  kategori: 'med',
  tag: [
    'bioinformatika',
    'DNA',
    'Needleman-Wunsch',
    'penjajaran sekuens',
    'epidemi',
    'SIR',
    'R0',
    'kekebalan kelompok',
    'epidemiologi'
  ],
  ringkas: 'Membandingkan urutan DNA dengan pemrograman dinamis, dan memahami kenapa kurva wabah naik lalu turun.',
  fungsi: `**Dua bidang tempat algoritma langsung menyentuh kesehatan orang banyak.**

Terpakai di:

- **Melacak virus** — membandingkan urutannya dari waktu ke waktu
- **Penyakit keturunan** — mencari perubahan satu huruf
- **Kebijakan wabah** — berapa orang yang perlu divaksin
- **Skripsi** — tema yang menggabungkan algoritma dan kesehatan`,
  feynman: {
    inti: `**Penjajaran DNA**: dua catatan resep yang disalin dari buku yang sama, bertahun-tahun lalu. Ada kata yang salah tulis, ada yang terlewat. Letakkan berdampingan, geser sedikit, sampai sebanyak mungkin kata berhadapan. Kamu tahu mana yang berubah.

**SIR**: kelas berisi 30 anak. Satu tahu gosip.

- **S**: belum tahu
- **I**: tahu dan masih bercerita
- **R**: tahu tetapi sudah bosan

Awalnya cepat, karena semua orang belum tahu. Lama-lama melambat, bukan karena gosipnya basi, tetapi karena **orang yang belum tahu makin sulit ditemukan**.`,
    istilah: [
      {
        awam: 'kata yang terlewat',
        teknis: 'gap (sela)'
      },
      {
        awam: 'salah tulis',
        teknis: 'substitusi (mutasi titik)'
      },
      {
        awam: 'satu anak bercerita ke berapa orang',
        teknis: 'R0'
      },
      {
        awam: 'belum tahu, bercerita, bosan',
        teknis: 'S, I, R'
      },
      {
        awam: 'gosip mati karena sulit mencari pendengar',
        teknis: 'kekebalan kelompok'
      }
    ],
    uji: [
      'Kenapa penjajaran memakai pemrograman dinamis, bukan mencoba semua?',
      'Kapan jumlah kasus mulai turun dalam model SIR?',
      'Kenapa model SIR tidak boleh dibaca sebagai ramalan yang pasti?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengisi tabel penjajaran dengan tangan, dan menghitung ambang kekebalan kelompok.',
    alat: [
      'Python 3',
      'Kertas berpetak'
    ],
    langkah: [
      {
        judul: 'Isi tabel penjajaran',
        isi: 'GATTACA dan GCATGCA. Cocok +1, beda −1, sela −1.'
      },
      {
        judul: 'Telusuri balik',
        isi: 'Dari pojok kanan bawah. Tulis hasilnya berhadapan.'
      },
      {
        judul: 'Terjemahkan DNA',
        isi: 'Tiga huruf menjadi satu asam amino. Ubah satu huruf, lihat akibatnya.'
      },
      {
        judul: 'Jalankan SIR',
        isi: 'R0 = 2,5. Catat puncaknya dan harinya.'
      },
      {
        judul: 'Turunkan kontaknya',
        isi: 'Bukan hanya jumlah totalnya yang berubah, tetapi juga **tinggi** puncaknya.'
      },
      {
        judul: 'Hitung ambang vaksin',
        isi: '1 − 1/R0.'
      }
    ],
    cek: [
      'Skor di pojok sama dengan jumlah skor penjajarannya',
      'S + I + R selalu tetap',
      'Kamu bisa menyebut tiga anggapan SIR yang tidak nyata'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Penjajaran**

| Algoritma | Mencari | Bedanya |
|---|---|---|
| Needleman-Wunsch | seluruh urutan (global) | sel boleh negatif |
| Smith-Waterman | potongan termirip (lokal) | sel minimal 0 |
| BLAST | potongan mirip di basis data raksasa | cepat, tidak dijamin terbaik |

\`F[i][j] = maks( F[i−1][j−1] + skor, F[i−1][j] − sela, F[i][j−1] − sela )\`

Ini saudara dekat **jarak sunting** dan LCS.

**Dari DNA ke protein**: DNA → RNA → protein. Tiga basa (kodon) = satu asam amino. Ada 64 kodon untuk 20 asam amino, sehingga sebagian perubahan tidak berpengaruh (*silent*). Sisipan satu huruf menggeser **semua** kodon sesudahnya.

**Model SIR**

- dS/dt = −βSI/N
- dI/dt = βSI/N − γI
- dR/dt = γI
- **R0 = β/γ**: rata-rata orang yang ditulari satu orang di populasi yang seluruhnya rentan

Kasus turun ketika S/N < 1/R0. Itulah **ambang kekebalan kelompok**: 1 − 1/R0.

**SEIR** menambah masa inkubasi. **Model berbasis agen** mengikuti setiap orang satu per satu.

**Batasnya**: SIR menganggap semua orang bertemu secara acak dan merata, tidak berubah perilaku, dan kebal selamanya. Gunanya membandingkan skenario, bukan menebak angka tanggal sekian.

**Privasi**: data genetik mengungkap kerabatmu juga, dan tidak bisa diganti. UU PDP memasukkannya ke data pribadi spesifik.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `KODON = {"GAG": "Glu", "GAA": "Glu", "GTG": "Val", "CCT": "Pro", "AGG": "Arg", "CTG": "Leu", "TGA": "BERHENTI", "GGA": "Gly", "GAC": "Asp"}
def baca(d): return [KODON.get(d[i:i + 3], "?") for i in range(0, len(d) - 2, 3)]

print("asli        ", baca("CCTGAGGAG"))
print("GAG jadi GAA", baca("CCTGAAGAG"), "tidak berpengaruh")
print("GAG jadi GTG", baca("CCTGTGGAG"), "satu asam amino berubah")
print("sisip satu C", baca("CCTCGAGGAG"), "semua sesudahnya bergeser")`,
      penjelasan: `Tiga perubahan sekecil satu huruf, tiga akibat yang sangat berbeda.

Yang kedua, Glu menjadi Val, adalah jenis perubahan yang menyebabkan penyakit **sel sabit** di gen hemoglobin.

Tanda tanya di baris terakhir hanya berarti kodonnya tidak ada di kamus kecil contoh ini. Di tabel lengkap, ke-64 kodon punya arti.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. Needleman-Wunsch ----------
def jajar(a, b, cocok=1, beda=-1, sela=-1):
    n, m = len(a), len(b)
    F = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): F[i][0] = i * sela
    for j in range(m + 1): F[0][j] = j * sela
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            F[i][j] = max(F[i-1][j-1] + (cocok if a[i-1] == b[j-1] else beda), F[i-1][j] + sela, F[i][j-1] + sela)
    x = y = ""; i, j = n, m
    while i or j:
        if i and j and F[i][j] == F[i-1][j-1] + (cocok if a[i-1] == b[j-1] else beda): x, y, i, j = a[i-1] + x, b[j-1] + y, i - 1, j - 1
        elif i and F[i][j] == F[i-1][j] + sela: x, y, i = a[i-1] + x, "-" + y, i - 1
        else: x, y, j = "-" + x, b[j-1] + y, j - 1
    return F[n][m], x, y
print("== Penjajaran ==")
for a, b in (("GATTACA", "GCATGCA"), ("ATGGAGCCTGACTGA", "ATGGTGCCTGCTGA")):
    s, x, y = jajar(a, b)
    print(x, "\n" + "".join("|" if p == q else " " for p, q in zip(x, y)), "\n" + y, "  skor", s)

# ---------- 2. Siapa kerabat terdekat? ----------
VIRUS = {"awal": "ATGCCGTTAGCAACGT", "v1": "ATGCCGTTAGCTACGT", "v2": "ATGACGTTAGCTACGT", "v3": "ATGCCGTTAGCAACCT"}
beda = lambda a, b: sum(p != q for p, q in zip(a, b))
print("\n== Banyaknya huruf berbeda ==")
print("      " + " ".join(n.rjust(5) for n in VIRUS))
for n, a in VIRUS.items(): print(n.ljust(5), " ".join(str(beda(a, b)).rjust(5) for b in VIRUS.values()))

# ---------- 3. SIR ----------
def sir(r0, sembuh=7, kebal=0.0, hari=400, N=100000):
    g = 1 / sembuh; b = r0 * g; I = 10.0; R = kebal * N; S = N - I - R; puncak = (0, 0); awal = R; dt = 0.1
    for t in range(int(hari / dt)):
        baru, pulih = b * S * I / N * dt, g * I * dt
        S, I, R = S - baru, I + baru - pulih, R + pulih
        if I > puncak[0]: puncak = (I, t * dt)
    return puncak, (N - S - awal) / N * 100
print("\n== SIR, 100.000 orang ==")
print("keadaan                 puncak sakit  hari  pernah sakit")
for nama, r, k in (("R0 = 2,5", 2.5, 0), ("kontak turun 40%", 1.5, 0), ("50% sudah kebal", 2.5, 0.5), ("65% sudah kebal", 2.5, 0.65)):
    (p, h), t = sir(r, kebal=k)
    print("%-23s %12.0f %5.0f %11.1f%%" % (nama, p, h, t))
print("ambang kekebalan kelompok untuk R0 = 2,5: %.0f%%" % ((1 - 1 / 2.5) * 100))
print("\nranjang 1000, 5% yang sakit perlu dirawat ->", {n: "cukup" if sir(r)[0][0] * 0.05 <= 1000 else "tidak cukup" for n, r in (("R0 2,5", 2.5), ("kontak turun", 1.5))})`
  },
  output: `== Penjajaran ==
G-ATTACA 
| | | || 
GCA-TGCA   skor 2
ATGGAGCCTGACTGA 
|||| ||||| |||| 
ATGGTGCCTG-CTGA   skor 11

== Banyaknya huruf berbeda ==
       awal    v1    v2    v3
awal      0     1     2     1
v1        1     0     1     2
v2        2     1     0     3
v3        1     2     3     0

== SIR, 100.000 orang ==
keadaan                 puncak sakit  hari  pernah sakit
R0 = 2,5                       23458    45        89.4%
kontak turun 40%                6321   113        58.3%
50% sudah kebal                 1083   172        18.6%
65% sudah kebal                   10     0         0.1%
ambang kekebalan kelompok untuk R0 = 2,5: 60%

ranjang 1000, 5% yang sakit perlu dirawat -> {'R0 2,5': 'tidak cukup', 'kontak turun': 'cukup'}`,
  proyek: [
    {
      nama: 'Tabel yang sudah kukenal (Analisis Algoritma)',
      isi: `Tabel penjajaran DNA ternyata tabel yang sama dengan **jarak sunting** untuk salah ketik. Yang berubah hanya angkanya: mencari skor terbesar, bukan biaya terkecil. Pemrograman dinamis yang kupakai untuk membandingkan dua kata dipakai peneliti untuk membandingkan dua makhluk.

Di bagian SIR, yang mengubah pikiranku adalah tinggi puncaknya. Menurunkan kontak bukan hanya mengurangi jumlah yang sakit, tetapi juga membuat mereka **tidak sakit bersamaan**.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membaca keluaran SIR sebagai ramalan tanggal.',
      kenapa: 'Orang mengubah perilakunya begitu mendengar kabar, dan model ini tidak tahu itu.',
      benar: 'Pakai untuk membandingkan skenario, dan tampilkan rentangnya.'
    },
    {
      salah: 'Membandingkan dua urutan DNA huruf demi huruf tanpa menjajarkan.',
      kenapa: 'Satu huruf hilang membuat semua sesudahnya tampak berbeda.',
      benar: 'Jajarkan dulu, baru hitung perbedaannya.'
    },
    {
      salah: 'Mengunggah data genetik ke layanan gratis untuk mencoba-coba.',
      kenapa: 'Data itu juga milik keluargamu, dan tidak bisa ditarik kembali.',
      benar: 'Pakai urutan publik dari basis data penelitian.'
    }
  ],
  analogi: `**Penjajaran** seperti mencocokkan dua rekaman lagu yang sama dari dua penyanyi. Yang satu melewatkan satu kata. Kalau diputar bersamaan, sejak kata itu semuanya meleset. Jeda sebentar di tempat yang tepat, dan keduanya kembali serempak.

**Kekebalan kelompok** seperti hutan dengan jarak antarpohon. Api tidak padam karena pohonnya tahan api, tetapi karena pohon berikutnya terlalu jauh.`,
  latihan: [
    'Isi tabel Needleman-Wunsch untuk ACG dan AG dengan tangan.',
    'Ubah programnya menjadi Smith-Waterman. Dua baris mana yang berubah?',
    'Hitung ambang kekebalan kelompok untuk R0 = 15 (mirip campak) dan 1,3.',
    'Tambahkan masa inkubasi 5 hari ke model. Apa yang berubah pada puncaknya?'
  ],
  kunci: [
    {
      petunjuk: 'Isi baris dan kolom pertama dengan 0, −1, −2, … Lalu setiap sel mengambil yang terbesar dari tiga arah.',
      jawab: `Cocok +1, beda −1, sela −1:

| | – | A | G |
|---|---|---|---|
| **–** | 0 | −1 | −2 |
| **A** | −1 | **1** | 0 |
| **C** | −2 | **0** | 0 |
| **G** | −3 | −1 | **1** |

**Contoh satu sel, baris C kolom G:**

- dari serong: 1 + (C lawan G, beda) = 1 − 1 = 0
- dari atas: 0 − 1 = −1
- dari kiri: 0 − 1 = −1
- yang terbesar: 0

**Menelusuri mundur** dari pojok kanan bawah: 1 datang dari serong (G cocok), 0 datang dari atas (C berpasangan dengan sela), 1 datang dari serong (A cocok).`,
      bahasa: 'teks',
      kode: ` A C G
 |   |
 A - G      skor 1 - 1 + 1 = 1`,
      catatan: '**Kesalahan yang paling sering:** lupa mengisi baris dan kolom pertama dengan angka negatif. Akibatnya sela di awal menjadi gratis.'
    },
    {
      petunjuk: 'Pertama, rumus sel tidak boleh di bawah nol. Kedua, penelusuran mulai dari sel terbesar dan berhenti di nol.',
      bahasa: 'python',
      kode: `def lokal(a, b, cocok=1, beda=-1, sela=-1):
    n, m = len(a), len(b); F = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1): F[i][j] = max(0, F[i-1][j-1] + (cocok if a[i-1] == b[j-1] else beda), F[i-1][j] + sela, F[i][j-1] + sela)      # perubahan 1: ada 0
    i, j = max(((i, j) for i in range(n + 1) for j in range(m + 1)), key=lambda p: F[p[0]][p[1]]); s, x, y = F[i][j], "", ""
    while F[i][j]:                                                                                                                             # perubahan 2: berhenti di 0
        if F[i][j] == F[i-1][j-1] + (cocok if a[i-1] == b[j-1] else beda): x, y, i, j = a[i-1] + x, b[j-1] + y, i - 1, j - 1
        elif F[i][j] == F[i-1][j] + sela: x, y, i = a[i-1] + x, "-" + y, i - 1
        else: x, y, j = "-" + x, b[j-1] + y, j - 1
    return s, x, y, f"mulai di huruf ke-{i + 1} dan ke-{j + 1}"
print(lokal("TTTTTGATTACATTTTT", "CCCGATTACACC")); print(lokal("ACGTACGT", "ACGAACGT")); print(lokal("AAAA", "CCCC"))`,
      keluaran: `(7, 'GATTACA', 'GATTACA', 'mulai di huruf ke-6 dan ke-4')
(6, 'ACGTACGT', 'ACGAACGT', 'mulai di huruf ke-1 dan ke-1')
(0, '', '', 'mulai di huruf ke-1 dan ke-1')`,
      catatan: `**Baris dan kolom pertama juga menjadi nol semua,** tetapi itu terjadi sendiri: karena tidak ada nilai di bawah nol, awalnya memang nol.

**Contoh pertama menemukan GATTACA di tengah dua urutan yang sisanya tidak mirip.** Needleman-Wunsch akan memaksa semua hurufnya dipasangkan, dan kemiripan itu tenggelam.

**Kapan memakai yang mana?** Dua gen yang sama dari dua hewan: global. Mencari satu potongan pendek di dalam genom yang panjang: lokal.`
    },
    {
      petunjuk: 'Ambang = 1 − 1/R0.',
      jawab: `- R0 = 15: 1 − 1/15 = **93,3%**
- R0 = 1,3: 1 − 1/1,3 = **23,1%**`,
      bahasa: 'python',
      kode: 'for r in (1.3, 2.5, 5, 15): a = 1 - 1 / r; print(f"R0 {r:>4}: ambang {a:.1%}" + "".join(f" | vaksin {e:.0%} ampuh: " + (f"{a / e:.0%} harus divaksin" if a / e <= 1 else "tidak akan cukup") for e in (.97, .9)))',
      keluaran: `R0  1.3: ambang 23.1% | vaksin 97% ampuh: 24% harus divaksin | vaksin 90% ampuh: 26% harus divaksin
R0  2.5: ambang 60.0% | vaksin 97% ampuh: 62% harus divaksin | vaksin 90% ampuh: 67% harus divaksin
R0    5: ambang 80.0% | vaksin 97% ampuh: 82% harus divaksin | vaksin 90% ampuh: 89% harus divaksin
R0   15: ambang 93.3% | vaksin 97% ampuh: 96% harus divaksin | vaksin 90% ampuh: tidak akan cukup`,
      catatan: `**Kalimat di balik rumusnya:** kalau satu orang menulari 15 orang, 14 di antaranya harus sudah kebal supaya hanya satu yang tertular. 14/15 = 93,3%.

**Vaksin tidak pernah 100% ampuh,** jadi yang harus divaksin lebih banyak daripada ambangnya. Untuk penyakit yang semenular campak, hampir semua orang. Itulah kenapa penurunan cakupan beberapa persen saja sudah memunculkan wabah.

**R0 bukan angka tetap.** Ia bergantung pada kepadatan, kebiasaan, dan cara orang bertemu. Dan ambang ini menganggap orang yang kebal tersebar merata. Kalau yang belum divaksin berkumpul di satu tempat, wabah tetap terjadi di sana.`
    },
    {
      petunjuk: 'Tambahkan satu kotak E di antara S dan I. Orang yang baru tertular menunggu di sana rata-rata lima hari sebelum bisa menulari.',
      bahasa: 'python',
      kode: `def model(r0, inkubasi=0, sembuh=7, hari=900, N=100000, dt=.1):
    g, b = 1 / sembuh, r0 / sembuh; S, E, I, puncak = N - 10.0, 0.0, 10.0, (0, 0)
    for t in range(int(hari / dt)):
        tular = b * S * I / N * dt; pindah = E / inkubasi * dt if inkubasi else tular; S -= tular; E += tular - pindah; I += pindah - g * I * dt
        if I > puncak[0]: puncak = (I, t * dt)
    return puncak, (N - S) / N
print("R0    inkubasi   puncak sakit   hari ke-   pernah sakit")
for r0 in (2.5, 1.5):
    for k in (0, 5): (p, h), s = model(r0, k); print(f"{r0} {k:>8} hari {p:>12,.0f} {h:>10.0f} {s:>13.1%}")`,
      keluaran: `R0    inkubasi   puncak sakit   hari ke-   pernah sakit
2.5        0 hari       23,458         45         89.4%
2.5        5 hari       13,452         96         89.3%
1.5        0 hari        6,321        113         58.3%
1.5        5 hari        3,675        211         58.3%`,
      catatan: `**Puncaknya datang jauh lebih lambat dan lebih rendah.** Setiap mata rantai penularan sekarang butuh waktu lebih lama.

**Yang pernah sakit pada akhirnya hampir persis sama.** Itu hanya ditentukan oleh R0, dan masa inkubasi tidak mengubah berapa orang yang ditulari setiap orang.

**Akibatnya untuk rumah sakit besar:** jumlah pasiennya sama, tetapi tidak datang sekaligus.

**Ada sisi buruknya:** selama lima hari, orang yang tertular belum terlihat. Saat kasus mulai banyak, yang di kotak E sudah jauh lebih banyak lagi. Tindakan hari ini baru terlihat hasilnya seminggu lebih kemudian.`
    }
  ]
});

TOPICS.push({
  id: 'med-simrs',
  judul: 'SIMRS, PACS, Klaim & Perangkat Medis',
  kategori: 'med',
  tag: [
    'SIMRS',
    'PACS',
    'BPJS',
    'INA-CBG',
    'klaim',
    'perangkat medis',
    'wearable',
    'alur pasien',
    'LIS',
    'RIS',
    'keselamatan pasien'
  ],
  ringkas: 'Perjalanan seorang pasien melewati semua sistem di rumah sakit, dan titik-titik tempat kesalahan terjadi.',
  fungsi: `**Menggabungkan rekam medis, laboratorium, radiologi, obat, dan pembayaran menjadi satu gambar.**

Terpakai di:

- **Proyek sistem informasi** — klinik dan rumah sakit adalah klien yang umum
- **Magang di rumah sakit** — tahu singkatan yang dipakai semua orang
- **Merancang aplikasi kesehatan** — kesalahan kecil bisa berakibat pada orang`,
  feynman: {
    inti: `Bayangkan pasien membawa **satu map**. Ia mampir ke pendaftaran, dokter, laboratorium, radiologi, apotek, lalu kasir. Dulu mapnya kertas, bisa hilang, dan hanya ada di satu tempat.

**SIMRS** adalah map yang bisa dibuka semua ruangan sekaligus, dan setiap ruangan hanya melihat halaman yang ia perlukan.

**PACS** adalah lemari foto rontgennya. Fotonya besar, jadi disimpan di lemari sendiri, dan di map hanya ada **nomor raknya**.

**Klaim**: rumah sakit tidak menagih per suntikan, tetapi per **paket penyakit**. Kalau kodenya salah tulis, yang dibayar juga salah.`,
    istilah: [
      {
        awam: 'map semua ruangan',
        teknis: 'SIMRS'
      },
      {
        awam: 'lemari foto',
        teknis: 'PACS'
      },
      {
        awam: 'sistem laboratorium, sistem radiologi',
        teknis: 'LIS, RIS'
      },
      {
        awam: 'paket penyakit',
        teknis: 'tarif per kasus (INA-CBG)'
      },
      {
        awam: 'gelang bernama di tangan',
        teknis: 'identifikasi pasien'
      }
    ],
    uji: [
      'Kenapa citra medis disimpan di PACS, bukan di basis data SIMRS?',
      'Apa akibat salah kode diagnosis bagi pasien dan rumah sakit?',
      'Kenapa jam tangan pintar belum tentu boleh dipakai untuk mendiagnosis?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menggambar alur pasien rawat jalan beserta sistemnya, dan merancang pemeriksaan sebelum obat diberikan.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Ikuti satu pasien',
        isi: 'Tulis setiap ruangan, data yang dibuat, dan data yang dibaca.'
      },
      {
        judul: 'Tandai titik rawan',
        isi: 'Nama mirip, hasil laboratorium tertukar, dosis salah satuan.'
      },
      {
        judul: 'Tentukan hak aksesnya',
        isi: 'Kasir perlu tahu tindakan, tetapi tidak perlu isi konsultasinya.'
      },
      {
        judul: 'Buat pemeriksaan lima benar',
        isi: 'Pasien, obat, dosis, cara, dan waktu.'
      },
      {
        judul: 'Periksa kelengkapan klaim',
        isi: 'Diagnosis utama, tindakan, dan ringkasan pulang.'
      },
      {
        judul: 'Rencanakan saat sistem mati',
        isi: 'Formulir kertas dan cara memasukkannya kembali.'
      }
    ],
    cek: [
      'Setiap pasien dikenali dengan dua tanda, bukan nama saja',
      'Semua akses tercatat',
      'Ada prosedur saat jaringan putus'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Sistem di rumah sakit**

| Sistem | Isi | Standar yang dipakai |
|---|---|---|
| SIMRS | pendaftaran, poli, kasir, stok | — |
| RME | catatan klinis | FHIR, ICD-10 |
| LIS | laboratorium | LOINC, HL7 |
| RIS | jadwal dan laporan radiologi | HL7 |
| PACS | gambar | DICOM |
| Farmasi | resep dan stok obat | kamus obat |

**Alur gambar**: dokter memesan → RIS menjadwalkan → alat memotret → PACS menyimpan → radiolog menulis laporan → SIMRS menampilkan **tautannya**.

**Pembiayaan**

- *Fee for service*: dibayar per tindakan. Risikonya tindakan berlebihan.
- *Kapitasi*: dibayar per peserta terdaftar, dipakai di puskesmas dan klinik. Risikonya pelayanan kurang.
- **Paket per kasus**: dipakai BPJS Kesehatan untuk rumah sakit lewat INA-CBG. Risikonya kode dinaikkan (*upcoding*).

Pemerintah menyiapkan pengelompokan baru untuk menggantikan INA-CBG, jadi periksa aturan terbarunya sebelum membuat aplikasi klaim.

**Kewajiban di Indonesia**: rekam medis elektronik diwajibkan lewat Permenkes 24/2022, dan datanya disambungkan ke SATUSEHAT.

**Perangkat yang dikenakan**

- Kebugaran (jumlah langkah) berbeda dari **alat kesehatan** yang butuh izin edar
- Detak dari cahaya (PPG) mudah terganggu gerakan
- Alarm palsu yang banyak membuat orang berhenti memakainya

**Keamanan**: rumah sakit adalah sasaran *ransomware* karena tidak bisa berhenti beroperasi. Alat medis lama sering tidak bisa diperbarui, jadi taruh di jaringan terpisah.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def dosis(mg_per_kg, berat, satuan):
    if satuan not in ("kg", "g"): raise ValueError("satuan berat tidak jelas")
    kg = berat / 1000 if satuan == "g" else berat
    if not 0.4 <= kg <= 300: raise ValueError("berat %s kg tidak wajar, timbang ulang" % kg)
    return mg_per_kg * kg

print(dosis(10, 12, "kg"), "mg |", dosis(10, 3200, "g"), "mg")
try: dosis(10, 3200, "kg")
except ValueError as e: print("ditolak:", e)`,
      penjelasan: `Bayi ditimbang dalam gram, orang dewasa dalam kilogram. Tanpa satuan, 3200 bisa menjadi dosis seribu kali lipat.

Batas "wajar" tidak menggantikan dokter. Gunanya menghentikan kesalahan ketik sebelum menjadi suntikan.

Angka di sini hanya contoh pemrograman, bukan pedoman dosis.`
    }
  ],
  kode: {
    python: String.raw`import datetime as dt

# ---------- 1. Pemeriksaan sebelum obat diberikan ----------
PASIEN = {"RM001": {"nama": "Pasien A", "lahir": "1980-03-02", "alergi": {"penisilin"}},
          "RM002": {"nama": "Pasien A", "lahir": "1995-11-20", "alergi": set()}}       # nama sama persis
RESEP = [{"rm": "RM001", "obat": "amoksisilin", "golongan": "penisilin", "mg": 500, "cara": "minum", "jam": 8},
         {"rm": "RM002", "obat": "parasetamol", "golongan": "analgesik", "mg": 500, "cara": "minum", "jam": 8}]
log = []
def beri(gelang, lahir, obat, mg, cara, jam, petugas):
    p = PASIEN[gelang]; r = next((x for x in RESEP if x["rm"] == gelang and x["obat"] == obat), None)
    salah = []
    if p["lahir"] != lahir: salah.append("tanggal lahir tidak cocok dengan gelang")
    if not r: salah.append("obat tidak ada di resep pasien ini")
    else:
        if r["golongan"] in p["alergi"]: salah.append("ALERGI " + r["golongan"])
        if r["mg"] != mg: salah.append("dosis %d, resep %d" % (mg, r["mg"]))
        if r["cara"] != cara: salah.append("cara pemberian beda")
        if abs(r["jam"] - jam) > 1: salah.append("bukan waktunya")
    log.append((petugas, gelang, obat, "DITAHAN: " + "; ".join(salah) if salah else "diberikan"))
    return log[-1][-1]
print("== Lima benar ==")
print("RM001:", beri("RM001", "1980-03-02", "amoksisilin", 500, "minum", 8, "perawat1"))
print("RM002, salah orang:", beri("RM002", "1980-03-02", "parasetamol", 500, "minum", 8, "perawat1"))
print("RM002:", beri("RM002", "1995-11-20", "parasetamol", 500, "minum", 8, "perawat2"))

# ---------- 2. Siapa boleh melihat apa ----------
BERKAS = {"identitas": "RM001", "diagnosis": "J18.9", "catatan": "keluhan pribadi pasien", "tindakan": "foto dada", "gambar": "pacs://studi/77"}
HAK = {"dokter": set(BERKAS), "radiolog": {"identitas", "tindakan", "gambar"}, "kasir": {"identitas", "tindakan"}, "apotek": {"identitas", "diagnosis"}}
print("\n== Satu map, beberapa mata ==")
for peran, h in HAK.items(): print(peran.ljust(9), sorted(h & set(BERKAS)))

# ---------- 3. Klaim: periksa sebelum dikirim ----------
TARIF = {"paru-ringan": 3500, "paru-berat": 6800}                                      # ribu rupiah, angka contoh
def kelompok(k): return "paru-berat" if k["penyulit"] else "paru-ringan"
KLAIM = [{"no": 1, "diagnosis": "J18.9", "penyulit": [], "ringkasan": True, "hari": 4, "biaya": 3100},
         {"no": 2, "diagnosis": "J18.9", "penyulit": ["gagal napas"], "ringkasan": True, "hari": 9, "biaya": 7400},
         {"no": 3, "diagnosis": "", "penyulit": [], "ringkasan": False, "hari": 3, "biaya": 2500},
         {"no": 4, "diagnosis": "J18.9", "penyulit": ["gagal napas"], "ringkasan": True, "hari": 1, "biaya": 1900}]
print("\n== Klaim ==")
for k in KLAIM:
    kurang = [n for n, ada in (("diagnosis", k["diagnosis"]), ("ringkasan pulang", k["ringkasan"])) if not ada]
    if kurang: print(k["no"], "dikembalikan, kurang:", ", ".join(kurang)); continue
    t = TARIF[kelompok(k)]; tanda = " <- perlu ditinjau: penyulit berat tetapi dirawat 1 hari" if k["penyulit"] and k["hari"] < 2 else ""
    print(k["no"], kelompok(k), "dibayar", t, "biaya", k["biaya"], "selisih %+d" % (t - k["biaya"]) + tanda)

# ---------- 4. Detak dari gelang ----------
detak = [72, 74, 73, 75, 178, 74, 72, 150, 152, 155, 151, 149, 153, 76]
gerak = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
polos = sum(d > 140 for d in detak)
pintar = [i for i in range(4, len(detak)) if all(d > 140 for d in detak[i-4:i+1]) and not any(gerak[i-4:i+1])]
print("\n== Alarm detak ==\nsetiap angka tinggi: %d alarm | lima menit berturut-turut tanpa gerakan: mulai menit ke-%d, %d kejadian" % (polos, pintar[0], 1))`
  },
  output: `== Lima benar ==
RM001: DITAHAN: ALERGI penisilin
RM002, salah orang: DITAHAN: tanggal lahir tidak cocok dengan gelang
RM002: diberikan

== Satu map, beberapa mata ==
dokter    ['catatan', 'diagnosis', 'gambar', 'identitas', 'tindakan']
radiolog  ['gambar', 'identitas', 'tindakan']
kasir     ['identitas', 'tindakan']
apotek    ['diagnosis', 'identitas']

== Klaim ==
1 paru-ringan dibayar 3500 biaya 3100 selisih +400
2 paru-berat dibayar 6800 biaya 7400 selisih -600
3 dikembalikan, kurang: diagnosis, ringkasan pulang
4 paru-berat dibayar 6800 biaya 1900 selisih +4900 <- perlu ditinjau: penyulit berat tetapi dirawat 1 hari

== Alarm detak ==
setiap angka tinggi: 7 alarm | lima menit berturut-turut tanpa gerakan: mulai menit ke-11, 1 kejadian`,
  proyek: [
    {
      nama: 'Dua pasien bernama sama (percobaan untuk catatan ini)',
      isi: `Aku sengaja membuat dua pasien dengan nama yang persis sama. Kalau program hanya memeriksa nama, obatnya lolos ke orang yang salah. Tanggal lahir yang menangkapnya.

Di aplikasi kasir, salah memilih pelanggan yang bernama sama paling-paling berarti salah tagihan. Di sini, akibat dari rancangan yang sama jauh lebih berat. Ukuran "cukup baik" tergantung siapa yang menanggung kesalahannya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyimpan gambar CT langsung di basis data SIMRS.',
      kenapa: 'Satu pemeriksaan bisa ratusan megabita dan memperlambat semua ruangan.',
      benar: 'Simpan di PACS, dan simpan pengenalnya di SIMRS.'
    },
    {
      salah: 'Mencari pasien dengan nama saja.',
      kenapa: 'Nama yang sama sangat umum.',
      benar: 'Pakai minimal dua tanda, misalnya nomor rekam medis dan tanggal lahir.'
    },
    {
      salah: 'Memberi peringatan untuk setiap hal kecil.',
      kenapa: 'Petugas akan menekan "abaikan" tanpa membaca, termasuk saat peringatannya penting.',
      benar: 'Tahan hanya yang berbahaya. Sisanya cukup catatan.'
    }
  ],
  analogi: `Bengkel resmi yang baik.

Mobilmu punya satu nomor rangka. Setiap mekanik melihat riwayatnya, tetapi kasir hanya melihat pekerjaannya. Foto kerusakannya disimpan di arsip, dan di lembar kerja hanya ada nomor fotonya. Sebelum kunci diserahkan, petugas mencocokkan **pelat dan STNK**, bukan hanya bertanya "yang merah, ya?".`,
  latihan: [
    'Gambar alur pasien gawat darurat. Bagian mana yang boleh dikerjakan sebelum identitasnya lengkap?',
    'Tambahkan pemeriksaan interaksi dua obat ke fungsi pemberian.',
    'Susun daftar kerja kertas untuk satu jam saat sistem mati.',
    'Sebutkan data dari gelang pintar yang berguna bagi dokter, dan yang hanya menambah kebisingan.'
  ],
  kunci: [
    {
      petunjuk: 'Pisahkan dua jalur: menyelamatkan orangnya, dan mengurus datanya. Mana yang boleh saling menunggu?',
      bahasa: 'teks',
      kode: ` pasien datang
     |
     v
 triase (warna) -----> gelang "Tn. X, laki-laki, 40-an, IGD-0304-02"
     |                      |
     |  TANPA identitas     |  menyusul, boleh berjam-jam
     v                      v
 stabilkan             cari identitas: KTP, keluarga, sidik jari
 periksa darah         daftarkan / temukan nomor rekam medis lama
 foto, obat darurat        |
     |                      v
     |                 GABUNGKAN nomor sementara dengan nomor asli
     v                 (dua orang memeriksa, bisa dibatalkan)
 keputusan: rawat, operasi, rujuk, pulang <----+
     |
     v
 pembiayaan dan kelengkapan surat   (paling akhir)`,
      catatan: `**Yang boleh sebelum identitas lengkap:** triase, menstabilkan, pemeriksaan, dan obat darurat. **Semua yang menyelamatkan nyawa.** Sistem yang menolak menyimpan hasil lab karena "NIK wajib diisi" adalah sistem yang berbahaya.

**Yang tidak boleh dilewati, bahkan saat darurat:** gelang dengan pengenal sementara. Dua pasien tak dikenal yang datang dari kecelakaan yang sama paling mudah tertukar.

**Langkah paling berisiko adalah penggabungan nomor.** Kalau salah gabung, alergi orang lain ikut masuk. Karena itu harus bisa dibatalkan.`
    },
    {
      petunjuk: 'Periksa obat yang akan diberikan terhadap semua obat yang **masih bekerja** di tubuhnya, bukan hanya yang ada di resep hari ini.',
      bahasa: 'python',
      kode: `BENTROK = {frozenset({"antikoagulan", "nsaid"}): ("berat", "perdarahan"), frozenset({"analgesik", "antasida"}): ("ringan", "penyerapan melambat")}
GOL = {"warfarin": "antikoagulan", "ibuprofen": "nsaid", "parasetamol": "analgesik", "antasida": "antasida"}; SISA = {"warfarin": 120, "ibuprofen": 12, "parasetamol": 8, "antasida": 4}      # jam, disederhanakan
riwayat, log = [], []
def beri(rm, obat, jam, petugas, alasan=None):
    T = []
    for r, o, j in riwayat:
        if r == rm and jam - j < SISA[o] and (b := BENTROK.get(frozenset({GOL[o], GOL[obat]}))): T.append((*b, f"{o} diberikan {jam - j} jam lalu"))
    tahan = any(t == "berat" for t, *_ in T) and not alasan
    if not tahan: riwayat.append((rm, obat, jam))
    log.append((petugas, rm, obat, "DITAHAN" if tahan else "diberikan" + (f", dengan alasan: {alasan}" if T and alasan else ""), T)); return log[-1][3:]
print("warfarin, jam 8     ", beri("RM001", "warfarin", 8, "p1")); print("ibuprofen, jam 56   ", beri("RM001", "ibuprofen", 56, "p2")); print("dengan alasan dokter", beri("RM001", "ibuprofen", 56, "p2", "disetujui dr_a, dipantau")); print("pasien lain         ", beri("RM002", "ibuprofen", 56, "p2")); print("parasetamol, antasida", beri("RM002", "parasetamol", 60, "p1"), beri("RM002", "antasida", 61, "p1"))`,
      keluaran: `warfarin, jam 8      ('diberikan', [])
ibuprofen, jam 56    ('DITAHAN', [('berat', 'perdarahan', 'warfarin diberikan 48 jam lalu')])
dengan alasan dokter ('diberikan, dengan alasan: disetujui dr_a, dipantau', [('berat', 'perdarahan', 'warfarin diberikan 48 jam lalu')])
pasien lain          ('diberikan', [])
parasetamol, antasida ('diberikan', []) ('diberikan', [('ringan', 'penyerapan melambat', 'parasetamol diberikan 1 jam lalu')])`,
      catatan: `**Warfarin yang diberikan dua hari lalu masih diperhitungkan.** Kalau hanya resep hari ini yang diperiksa, bentrokan ini lolos.

**Yang ringan tidak menahan,** hanya dicatat. Kalau semuanya ditahan, perawat akan belajar menekan "lanjutkan" tanpa membaca.

**Yang berat boleh dilewati dengan alasan.** Kadang dokter memang memutuskan manfaatnya lebih besar. Sistemnya tidak boleh menghalangi, tetapi harus mencatat siapa dan kenapa.

**Lama kerja obat di sini disederhanakan** dan tidak boleh dipakai untuk pasien.`
    },
    {
      petunjuk: 'Tanyakan ke setiap bagian: "Kalau layarmu mati selama satu jam, informasi apa yang paling cepat kamu butuhkan?"',
      jawab: `**DAFTAR KERJA SAAT SISTEM MATI** (disimpan di map merah di setiap ruangan)

**Menit 0–5**

- Kepala jaga mengumumkan: "Sistem mati, pakai kertas." Catat jamnya: ______
- Ambil map merah: formulir resep, formulir lab, gelang kosong, daftar nomor telepon
- Buka cetakan terakhir daftar pasien (dicetak otomatis **setiap 4 jam**): nama, kamar, alergi, obat berikutnya

**Selama mati**

- Resep ditulis tangan, dibacakan ulang oleh perawat
- **Alergi ditanyakan langsung** ke pasien atau keluarganya, setiap kali
- Hasil lab kritis ditelepon, lalu dibacakan ulang oleh penerimanya
- Nomor lab memakai nomor cadangan: DT-001, DT-002, …

**Setelah menyala**

- Yang dimasukkan lebih dulu: obat yang sudah diberikan, alergi baru, hasil lab
- Setiap data diberi keterangan "disalin dari kertas", dengan jam **kejadiannya**, bukan jam mengetiknya
- Kertasnya disimpan, tidak dibuang

**Yang paling sering dilupakan adalah cetakan otomatisnya.** Setelah sistemnya mati, sudah terlambat untuk mencetak.

**Latihlah dua kali setahun,** termasuk sekali di malam hari saat petugasnya sedikit.`
    },
    {
      petunjuk: 'Untuk setiap data, tanyakan: "Kalau dokternya melihat ini, apakah keputusannya bisa berubah?"',
      jawab: `| Data | Berguna? | Kenapa |
|---|---|---|
| denyut istirahat, dirangkum per minggu | ya | perubahan perlahan sulit terlihat tanpa catatan panjang |
| catatan irama saat jantung terasa berdebar | ya | gejalanya sering hilang saat tiba di klinik |
| kejadian jatuh | ya | terutama untuk orang tua yang tinggal sendiri |
| perubahan jumlah langkah setelah operasi | ya | tanda pemulihan yang sederhana |
| denyut setiap detik selama tiga bulan | tidak | delapan juta angka, tidak ada yang akan membacanya |
| "skor kebugaran 82" | tidak | rumusnya rahasia, tidak bisa ditafsirkan |
| tahap tidur menit demi menit | jarang | taksirannya kasar; lama tidurnya lebih bisa dipercaya |
| kalori terbakar | tidak | melesetnya terlalu besar |

**Polanya:** yang berguna adalah **perubahan terhadap kebiasaan orang itu sendiri**, dan kejadian yang jarang tetapi penting.

**Bentuk kirimannya lebih penting daripada datanya.** Satu halaman: tiga grafik, satu kalimat, dan apa yang ditanyakan pasiennya.

**Kebisingan punya korban.** Gelang yang salah mengira gerakan sebagai irama yang tidak normal mengirim orang sehat ke dokter, dengan cemas. Dan data kesehatan yang dikirim ke pihak ketiga tidak bisa ditarik kembali.`
    }
  ]
});
