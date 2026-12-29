/* ============================================================
   crm.js — materi Customer Relationship Management
   (IF21B12, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Buttle & Maklan, Customer Relationship Management
     - Kumar & Reinartz, Customer Relationship Management
     - Fader & Hardie (2007), How to Project Customer Retention
     - Kaplan & Meier (1958), penaksiran masa bertahan
     - Reichheld (2003), asal usul Net Promoter Score
     - UU 27/2022 tentang Pelindungan Data Pribadi

   Segmentasi RFM dan retensi per kohort sudah ada di
   E-Commerce (topik CRM), begitu juga biaya akuisisi dan uji
   A/B; di sini tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, memakai data BUATAN, dan isi `output` disalin dari
   hasil eksekusinya. Percobaan di "Dari Proyekku" dijalankan
   ulang untuk catatan ini memakai aturan dari kode tugas
   kuliah; percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Strategi CRM: Tiga Jenis, RFM & Rekomendasi Silang
   ============================================================ */

TOPICS.push({
  id: 'crm-data-pelanggan',
  judul: 'Satu Pandangan Pelanggan: Data Kembar & Penggabungan',
  kategori: 'crm',
  tag: ['CRM', 'data ganda', 'pencocokan data', 'deduplikasi', 'golden record', 'nomor HP', 'single customer view'],
  ringkas: 'Satu orang bisa tercatat tiga kali dengan nama dan nomor yang sedikit berbeda; topik ini membahas cara menemukan dan menggabungkannya dengan aman.',

  fungsi: `**Memastikan setiap pelanggan dikenal sebagai satu orang, di semua bagian, sebelum dilayani atau dihitung.**

Terpakai di:

- **Riwayat pelanggan** — pembelian di toko dan di aplikasi berada di satu tempat
- **Pengiriman pesan** — orang yang sama tidak dikirimi tiga kali
- **Hitungan pelanggan** — jumlah orang, bukan jumlah baris
- **Penggabungan dua usaha** — dua daftar menjadi satu`,

  feynman: {
    inti: `Di ponselmu mungkin ada tiga kontak: "Budi", "Budi Kos", dan "Mas Budi baru". Semuanya orang yang sama. Saat kamu mencari percakapan lama, sebagian ada di kontak pertama, sebagian di kontak ketiga.

Toko mengalami hal serupa, hanya ribuan kali lebih banyak. Nomornya kadang ditulis 0812, kadang +62812. Namanya kadang salah ketik.

Menggabungkannya punya dua risiko yang berlawanan. Terlalu hati-hati, kembarannya tetap ada. Terlalu berani, **dua orang berbeda** menjadi satu, lalu yang satu melihat riwayat belanja yang lain.`,
    istilah: [
      { awam: 'semua tentang satu orang di satu tempat', teknis: 'single customer view' },
      { awam: 'mencari baris yang milik orang yang sama', teknis: 'record linkage (pencocokan)' },
      { awam: 'menghapus baris kembar', teknis: 'deduplikasi' },
      { awam: 'baris terbaik hasil gabungan', teknis: 'golden record' },
      { awam: 'aturan nilai mana yang dipakai', teknis: 'survivorship rule' }
    ],
    uji: [
      'Kenapa menggabungkan dua orang yang berbeda lebih berbahaya daripada membiarkan satu orang kembar?',
      'Kenapa nomor HP perlu dibakukan sebelum dibandingkan?',
      'Kenapa id lama tidak boleh dibuang setelah digabung?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membakukan data kontak, menilai aturan pencocokan, dan menggabungkan baris tanpa kehilangan riwayat.',
    alat: ['Python atau SQL', 'Daftar pelanggan', 'Beberapa pasangan yang sudah diperiksa orang'],
    langkah: [
      { judul: 'Bakukan dulu',
        isi: `Nomor HP ke satu bentuk, nama tanpa spasi ganda, email huruf kecil.` },
      { judul: 'Pilih tanda pengenal yang kuat',
        isi: `Nomor HP atau email. Nama hanya sebagai pendukung.` },
      { judul: 'Kelompokkan supaya hemat',
        isi: `Bandingkan hanya yang berada dalam blok yang sama.` },
      { judul: 'Bagi menjadi tiga hasil',
        isi: `Pasti sama, pasti beda, dan perlu dilihat orang.` },
      { judul: 'Gabungkan dengan jejak',
        isi: `Simpan id lama, dan pastikan penggabungannya bisa dibatalkan.` }
    ],
    cek: [
      'Nomor dibakukan saat disimpan, bukan saat dicari',
      'Aturannya diuji pada pasangan yang sudah diketahui',
      'Id lama masih menunjuk ke pelanggan yang benar',
      'Penggabungan bisa dibatalkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 266 baris untuk 200 orang',

  konsep: `
**Tiga jenis CRM**

- **Operasional** — mencatat dan mengerjakan: penjualan, pemasaran, layanan
- **Analitis** — mempelajari: siapa akan pergi, siapa layak ditawari
- **Kolaboratif** — berbagi catatan antarbagian dan antarsaluran

Ketiganya bergantung pada satu hal yang sama: tahu bahwa dua catatan adalah satu orang.

**Tepat dan lengkap**

| Ukuran | Pertanyaan |
|---|---|
| ketepatan (precision) | dari yang kusebut kembar, berapa yang benar? |
| kelengkapan (recall) | dari yang benar kembar, berapa yang kutemukan? |

Untuk pelanggan, ketepatan biasanya diutamakan, karena penggabungan yang keliru membuka data orang lain.

**Dari mana identitasnya**

- **Pasti** — nomor HP yang sudah diverifikasi, nomor anggota
- **Kemungkinan** — nama mirip, alamat mirip, perangkat sama

Beberapa petunjuk lemah bisa digabung menjadi satu skor (cara Fellegi-Sunter): petunjuk langka seperti nama yang jarang diberi bobot besar.

**Memilih nilai yang bertahan**

Setiap kolom bisa punya aturan sendiri: alamat yang terbaru, nama yang terlengkap, poin dijumlahkan, izin pemasaran yang **paling ketat**.

**Hak pelanggan**

UU 27/2022 memberi orang hak untuk memperbaiki dan meminta penghapusan datanya. Kalau datanya tersebar di tiga baris, permintaan itu hanya dipenuhi sepertiganya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def baku(hp):
    """0812, 62812, dan +62812 menjadi satu bentuk."""
    a = "".join(c for c in hp if c.isdigit())
    return "62" + a[1:] if a.startswith("0") else a`,
      penjelasan: `
**Bagian 1**: ada 266 baris untuk 200 orang. Nomor HP apa adanya semuanya unik, jadi pemeriksaan "nomor sudah terdaftar" tidak menemukan apa pun. Setelah dibakukan, tinggal 226.

**Bagian 2**: "HP sama" selalu tepat, tetapi hanya menemukan 61%, karena sebagian orang mengganti nomor. "Nama sama persis" tepat 11% saja: di daftar nama buatan yang pendek ini, banyak orang memang bernama sama. "Nama mirip" paling lengkap, 76%, tetapi empat dari lima pasangannya keliru.

**Bagian 3**: memblok menurut empat angka akhir nomor mengurangi 35.245 perbandingan menjadi 41.

**Bagian 4**: tiga baris menjadi satu, dengan alamat terbaru, nama terlengkap, dan poin yang dijumlahkan. Ketiga id lama tetap bisa dicari.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Satu orang, tiga baris: menemukan dan
# menggabungkan data pelanggan yang kembar.
# ============================================
import random
from itertools import combinations

r = random.Random(3)
DEPAN = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fitri", "Gilang", "Hana",
         "Indra", "Joko", "Kartika", "Lestari", "Maya", "Nanda", "Putri"]
BELAKANG = ["Saputra", "Wijaya", "Lestari", "Santoso", "Pratama",
            "Hidayat", "Utami", "Nugroho", "Rahayu", "Kusuma"]


def baku(hp):
    """0812, 62812, dan +62812 menjadi satu bentuk."""
    a = "".join(c for c in hp if c.isdigit())
    return "62" + a[1:] if a.startswith("0") else a


def salah_ketik(s):
    i = r.randrange(1, len(s) - 1)
    return r.choice([s[:i] + s[i + 1:], s[:i] + s[i + 1] + s[i] + s[i + 2:],
                     s[:i] + r.choice("aeiou") + s[i + 1:]])


data = []                                  # (orang, nama, hp)
for o in range(200):
    nama = f"{r.choice(DEPAN)} {r.choice(BELAKANG)}"
    inti = "8" + "".join(r.choice("0123456789") for _ in range(10))
    data.append((o, nama, "0" + inti))
    if r.random() < .3:                    # terdaftar lagi
        n = salah_ketik(nama) if r.random() < .6 else nama
        h = r.choice(["62", "+62"]) + inti
        if r.random() < .3:                # ganti nomor
            h = "08" + "".join(r.choice("0123456789") for _ in range(10))
        data.append((o, n, h))
r.shuffle(data)
print("1) Berapa pelanggan sebenarnya?")
print("   baris:", len(data), "| orang:", len({o for o, _, _ in data}))
print("   HP unik apa adanya   :", len({h for _, _, h in data}))
print("   HP unik setelah baku :", len({baku(h) for _, _, h in data}))


def mirip(a, b):
    """1 - jarak edit / panjang."""
    L = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        K = [i]
        for j, y in enumerate(b, 1):
            K.append(min(L[j] + 1, K[-1] + 1, L[j - 1] + (x != y)))
        L = K
    return 1 - L[-1] / max(len(a), len(b))


print("\n2) Aturan pencocokan: tepat atau lengkap?")
benar = {(i, j) for i, j in combinations(range(len(data)), 2)
         if data[i][0] == data[j][0]}
S = {}
for i, j in combinations(range(len(data)), 2):
    S[i, j] = (baku(data[i][2]) == baku(data[j][2]),
               mirip(data[i][1].lower(), data[j][1].lower()))
ATURAN = [("HP sama", lambda h, n: h), ("nama sama persis",
                                        lambda h, n: n == 1),
          ("nama mirip >= 0,85", lambda h, n: n >= .85),
          ("HP sama DAN nama mirip >= 0,6", lambda h, n: h and n >= .6)]
for nama, f in ATURAN:
    p = {k for k, v in S.items() if f(*v)}
    k = len(p & benar)
    print(f"   {nama:<30}: {len(p):4} pasangan, tepat"
          f" {k / len(p):4.0%}, lengkap {k / len(benar):4.0%}")

print("\n3) Memblok: tidak semua pasangan perlu dibandingkan")
B = {}
for i, (_, _, h) in enumerate(data):
    B.setdefault(baku(h)[-4:], []).append(i)
n = sum(len(v) * (len(v) - 1) // 2 for v in B.values())
print(f"   semua pasangan {len(S):,}, dengan blok 4 angka akhir HP {n}")

print("\n4) Menggabungkan tanpa kehilangan riwayat")
baris = [{"id": 7, "nama": "Budi S", "alamat": "", "ubah": 3, "poin": 40},
         {"id": 91, "nama": "Budi Santoso", "alamat": "Jl. Melati 2",
          "ubah": 1, "poin": 15},
         {"id": 140, "nama": "Budi Santoso", "alamat": "Jl. Kenanga 9",
          "ubah": 9, "poin": 5}]
emas = {"id": min(b["id"] for b in baris),
        "nama": max((b["nama"] for b in baris), key=len),
        "alamat": max((b for b in baris if b["alamat"]),
                      key=lambda b: b["ubah"])["alamat"],
        "poin": sum(b["poin"] for b in baris)}
print("  ", emas)
print("   id lama tetap menunjuk:", {b["id"]: emas["id"] for b in baris})`
  },

  output: `1) Berapa pelanggan sebenarnya?
   baris: 266 | orang: 200
   HP unik apa adanya   : 266
   HP unik setelah baku : 226

2) Aturan pencocokan: tepat atau lengkap?
   HP sama                       :   40 pasangan, tepat 100%, lengkap  61%
   nama sama persis              :  201 pasangan, tepat  11%, lengkap  35%
   nama mirip >= 0,85            :  275 pasangan, tepat  18%, lengkap  76%
   HP sama DAN nama mirip >= 0,6 :   40 pasangan, tepat 100%, lengkap  61%

3) Memblok: tidak semua pasangan perlu dibandingkan
   semua pasangan 35,245, dengan blok 4 angka akhir HP 41

4) Menggabungkan tanpa kehilangan riwayat
   {'id': 7, 'nama': 'Budi Santoso', 'alamat': 'Jl. Kenanga 9', 'poin': 60}
   id lama tetap menunjuk: {7: 7, 91: 7, 140: 7}`,

  proyek: [
    {
      nama: 'Nomor WhatsApp yang bisa didaftarkan tiga kali (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku sudah memeriksa nomor WhatsApp dengan dua aturan: bentuknya harus benar, dan nomornya belum terdaftar. Untuk catatan ini kucoba nomor contoh yang sama dalam tiga tulisan, memakai pola dan batasan UNIQUE yang sama:

| Ditulis | Bentuk | Disimpan |
|---|---|---|
| 081234567890 | sah | ya |
| 6281234567890 | sah | ya |
| +6281234567890 | sah | ya |

Ketiganya lolos. Aturan bentuknya sengaja menerima ketiga awalan, sedangkan pemeriksaan uniknya membandingkan **tulisannya**, bukan nomornya. Jadi satu orang bisa punya tiga akun, dengan poin yang terpecah tiga.

Perbaikannya satu langkah: ubah nomornya ke bentuk 62 **sebelum** divalidasi. Setelah itu batasan UNIQUE yang sudah ada langsung bekerja sebagaimana mestinya.

Kalau aplikasinya sudah dipakai, ada pekerjaan tambahan. Data lama harus dibakukan juga, dan yang ternyata kembar digabung dulu, karena batasan UNIQUE akan menolak pembakuan yang menghasilkan nomor sama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menggabungkan pelanggan karena namanya sama.',
      kenapa: 'Banyak orang bernama sama, dan riwayatnya bercampur.',
      benar: 'Syaratkan tanda pengenal yang kuat.'
    },
    {
      salah: 'Memeriksa duplikat tanpa membakukan.',
      kenapa: '0812 dan +62812 dianggap dua orang.',
      benar: 'Bakukan saat disimpan.'
    },
    {
      salah: 'Menghapus baris kembar yang lebih baru.',
      kenapa: 'Pesanan dan poinnya ikut hilang.',
      benar: 'Pindahkan riwayatnya dulu, lalu tandai barisnya.'
    },
    {
      salah: 'Menggabungkan izin pemasaran dengan mengambil yang "ya".',
      kenapa: 'Orang yang sudah menolak dikirimi lagi.',
      benar: 'Ambil pilihan yang paling ketat, atau yang terbaru.'
    }
  ],

  analogi: `Bayangkan **rekam medis yang tersebar di tiga map**.

Map pertama mencatat alergi, map kedua obat rutin, map ketiga hasil laboratorium. Dokter yang hanya memegang map kedua tidak tahu tentang alerginya. Tetapi menyatukan map dua pasien berbeda yang kebetulan bernama sama jauh **lebih gawat**. Karena itu petugas arsip mencocokkan tanggal lahir dan nomor identitas, dan bertanya kalau ragu.`,

  latihan: [
    'Tulis fungsi pembaku untuk nomor yang ditulis "0812-3456-7890" dan "(+62) 812 3456 7890".',
    'Tambahkan alamat sebagai petunjuk ketiga. Apakah kelengkapannya naik tanpa merusak ketepatan?',
    'Rancang tabel yang mencatat penggabungan supaya bisa dibatalkan.',
    'Di ponselmu, cari satu orang yang punya lebih dari satu kontak. Petunjuk apa yang membuatmu yakin?'
  ],
  kunci: [
    {
      petunjuk: 'Buang semua yang bukan angka, lalu seragamkan awalannya: 0, 62, dan 0062 menjadi satu bentuk.',
      bahasa: 'python',
      kode: `def baku(hp):
    a = "".join(c for c in hp if c.isdigit())
    if a.startswith("00"): a = a[2:]                                  # 0062 = +62
    if a.startswith("0"): a = "62" + a[1:]
    elif a.startswith("8"): a = "62" + a                              # orang sering menulis tanpa 0
    return a if a.startswith("628") and 11 <= len(a) <= 14 else None
for hp in ("0812-3456-7890", "(+62) 812 3456 7890", "812 3456 7890", "0062 812 3456 7890", "+62 0812 3456 7890", "0812-3456", "(021) 555 0100"): print(f"{hp:<22}", baku(hp))`,
      keluaran: `0812-3456-7890         6281234567890
(+62) 812 3456 7890    6281234567890
812 3456 7890          6281234567890
0062 812 3456 7890     6281234567890
+62 0812 3456 7890     None
0812-3456              None
(021) 555 0100         None`,
      catatan: `**Kedua nomor di soal menjadi 6281234567890.**

**Baris kelima gagal, dan itu disengaja terlihat:** "+62 0812" (dengan 0 yang tidak perlu) sering ditulis orang. Tambahkan aturan untuk \`620\` kalau datamu banyak yang begitu.

**Kembalikan "tidak sah", jangan menebak.** Nomor yang terpotong lebih baik kosong daripada kebetulan cocok dengan orang lain.

**Simpan dua-duanya:** yang ditulis pelanggan dan yang sudah dibakukan. Yang dibakukan untuk mencari, yang asli untuk memeriksa kalau aturanmu keliru.`
    },
    {
      petunjuk: 'Aturan barunya: HP sama, ATAU nama mirip DAN alamat mirip. Hati-hati dengan saudara serumah.',
      bahasa: 'python',
      kode: `import random
from itertools import combinations
r = random.Random(3); DEPAN = "Andi Budi Citra Dewi Eko Fitri Gilang Hana Indra Joko Kartika Maya Nanda Putri".split(); BELAKANG = "Saputra Wijaya Lestari Santoso Pratama Hidayat Utami Nugroho Rahayu Kusuma".split(); JALAN = "Melati Kenanga Mawar Anggrek Cempaka Dahlia Teratai Flamboyan".split()
def mirip(a, b):
    L = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        K = [i]
        for j, y in enumerate(b, 1): K.append(min(L[j] + 1, K[-1] + 1, L[j - 1] + (x != y)))
        L = K
    return 1 - L[-1] / max(len(a), len(b))
typo = lambda s: (lambda i: s[:i] + s[i + 1:])(r.randrange(1, len(s) - 1)); hp = lambda: "628" + "".join(r.choice("0123456789") for _ in range(9)); D = []; o = 0
for _ in range(110):
    jl, no, akhir = r.choice(JALAN), r.randrange(1, 150), r.choice(BELAKANG)
    for _ in range(2 if r.random() < .25 else 1):                     # kadang dua orang serumah, nama belakangnya sama
        n, h = f"{r.choice(DEPAN)} {akhir}", hp(); o += 1; D.append((o, n, h, f"jl {jl} no {no}".lower()))
        if r.random() < .3: D.append((o, typo(n) if r.random() < .6 else n, hp() if r.random() < .4 else h, f"jln. {typo(jl) if r.random() < .3 else jl} {no}".lower()))
rapi = lambda a: a.replace("jln.", "jl").replace(" no ", " "); P = list(combinations(range(len(D)), 2)); benar = {(i, j) for i, j in P if D[i][0] == D[j][0]}
S = {(i, j): (D[i][2] == D[j][2], mirip(D[i][1].lower(), D[j][1].lower()), mirip(rapi(D[i][3]), rapi(D[j][3])) if rapi(D[i][3]).split()[-1] == rapi(D[j][3]).split()[-1] else 0) for i, j in P}
for nama, f in (("HP sama", lambda h, n, a: h), ("HP sama ATAU nama mirip", lambda h, n, a: h or n >= .85), ("HP sama ATAU alamat mirip", lambda h, n, a: h or a >= .85), ("HP sama ATAU (nama DAN alamat mirip)", lambda h, n, a: h or n >= .85 and a >= .85)):
    p = {k for k, v in S.items() if f(*v)}; k = len(p & benar); print(f"{nama:<38} tepat {k / len(p):>4.0%}, lengkap {k / len(benar):>4.0%}")`,
      keluaran: `HP sama                                tepat 100%, lengkap  43%
HP sama ATAU nama mirip                tepat  24%, lengkap 100%
HP sama ATAU alamat mirip              tepat  40%, lengkap 100%
HP sama ATAU (nama DAN alamat mirip)   tepat  98%, lengkap 100%`,
      catatan: `**Ya, asalkan alamatnya digabung dengan nama, bukan berdiri sendiri.** Alamat saja menyatukan kakak dan adik yang serumah. Nama saja menyatukan dua orang yang kebetulan bernama sama.

**Dua petunjuk lemah bersama-sama menjadi kuat,** karena jarang sekali kebetulan terjadi dua kali.

**Nomor rumahnya diperiksa persis,** tidak hanya "mirip". "Melati 12" dan "Melati 13" mirip 90%, tetapi itu tetangga.`
    },
    {
      petunjuk: 'Jangan ubah transaksi lama. Catat saja bahwa "id 91 sekarang berarti id 7", dan siapa yang memutuskan.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:"); q = lambda s, *a: db.execute(s, a).fetchall()
db.executescript("""CREATE TABLE pelanggan(id INTEGER PRIMARY KEY, nama TEXT); CREATE TABLE transaksi(pelanggan INT, nilai INT);
CREATE TABLE gabung(id INTEGER PRIMARY KEY, lama INT, tujuan INT, alasan TEXT, oleh TEXT, kapan TEXT, batal_oleh TEXT, batal_kapan TEXT, CHECK(lama <> tujuan));
CREATE UNIQUE INDEX satu_saja ON gabung(lama) WHERE batal_kapan IS NULL;
CREATE VIEW siapa AS SELECT p.id, COALESCE(g.tujuan, p.id) AS jadi FROM pelanggan p LEFT JOIN gabung g ON g.lama = p.id AND g.batal_kapan IS NULL;
INSERT INTO pelanggan VALUES(7,'Budi S'),(91,'Budi Santoso'),(140,'Budi Santosa'); INSERT INTO transaksi VALUES(7,40),(91,15),(140,5);""")
lihat = lambda: q("SELECT s.jadi, SUM(t.nilai) FROM transaksi t JOIN siapa s ON s.id = t.pelanggan GROUP BY 1")
print("awal              :", lihat()); db.executemany("INSERT INTO gabung(lama,tujuan,alasan,oleh,kapan) VALUES(?,7,?,?,?)", [(91, "HP sama", "sistem", "03-01"), (140, "nama mirip 92%", "ani", "03-02")]); print("setelah digabung  :", lihat())
db.execute("UPDATE gabung SET batal_oleh='bima', batal_kapan='03-09' WHERE lama=140"); print("140 dibatalkan    :", lihat()); print("riwayat 140       :", q("SELECT alasan, oleh, kapan, batal_oleh, batal_kapan FROM gabung WHERE lama=140")[0])
try: db.execute("INSERT INTO gabung(lama,tujuan,alasan,oleh,kapan) VALUES(91,140,'x','x','x')")
except sqlite3.IntegrityError: print("91 digabung ke dua orang sekaligus: ditolak")`,
      keluaran: `awal              : [(7, 40), (91, 15), (140, 5)]
setelah digabung  : [(7, 60)]
140 dibatalkan    : [(7, 55), (140, 5)]
riwayat 140       : ('nama mirip 92%', 'ani', '03-02', 'bima', '03-09')
91 digabung ke dua orang sekaligus: ditolak`,
      catatan: `**Kuncinya: transaksi tidak pernah disentuh.** Kalau \`transaksi.pelanggan\` diubah menjadi 7, tidak ada lagi yang tahu mana yang asalnya 140, dan pembatalan menjadi mustahil.

**Simpan alasannya.** Kalau ternyata aturan "nama mirip 92%" sering keliru, kamu bisa mencari dan membatalkan semua penggabungan dengan alasan itu.

**Satu hal yang masih harus diurus:** gabungan berantai (91 → 7, lalu 7 → 3). Paling mudah, larang tujuan yang sendirinya sudah digabung, lalu arahkan semuanya ke tujuan terakhir.`
    },
    {
      petunjuk: 'Perhatikan petunjuk apa yang kamu pakai tanpa sadar: nomor, foto, isi percakapan, atau siapa yang mengenalkan.',
      jawab: `**Contoh:** "Pak Tono AC" dan "Tono Service". Nomornya berbeda.

| Petunjuk | Seberapa kuat | Bisa dipakai program? |
|---|---|---|
| nomor sama setelah dibakukan | sangat kuat | ya |
| foto profil sama | kuat | sulit, dan menyangkut privasi |
| nama mirip dan pekerjaan sama | sedang | sebagian |
| isi percakapan menyambung | kuat | tidak pantas dibaca program |
| kamu ingat ia pernah ganti nomor | sangat kuat | tidak ada di data |

**Yang biasanya ditemukan:** kamu yakin karena **beberapa** petunjuk lemah sekaligus, bukan karena satu yang kuat. Itulah cara Fellegi-Sunter bekerja.

**Dan sering kali petunjuk terkuatnya tidak ada di data.** Karena itu sistem yang baik tidak memaksakan jawaban. Pasangan yang meragukan ditaruh di daftar "periksa", lalu ditanyakan ke orangnya saat ia datang: "Nomor yang lama masih dipakai, Pak?"`
    }
  ]
});

TOPICS.push({
  id: 'crm-corong-penjualan',
  judul: 'Corong Penjualan, Ramalan & Skor Calon',
  kategori: 'crm',
  tag: ['sales pipeline', 'corong penjualan', 'lead scoring', 'ramalan penjualan', 'CRM operasional', 'konversi', 'prospek'],
  ringkas: 'Mengubah daftar calon pembeli menjadi ramalan yang jujur, lengkap dengan rentangnya, dan memilih siapa yang dihubungi lebih dulu.',

  fungsi: `**Mengetahui berapa yang kira-kira akan masuk, dan ke mana waktu tim penjualan sebaiknya dipakai.**

Terpakai di:

- **Penjualan antarperusahaan** — prosesnya berminggu-minggu, lewat beberapa tahap
- **Agensi dan jasa** — berapa penawaran untuk mendapat empat klien?
- **Pendaftaran kampus atau kursus** — dari tertarik sampai membayar
- **Pencarian dana** — sponsor untuk acara`,

  feynman: {
    inti: `Kamu mencari sponsor untuk acara kampus. Dari 40 yang dihubungi, 20 membalas, 12 minta proposal, 7 mau bertemu, dan 5 setuju. Jumlahnya selalu mengecil. Itulah **corong**.

Kalau bulan depan kamu butuh 5 sponsor lagi, kamu tidak menunggu 5 balasan. Kamu tahu harus menghubungi sekitar 40.

Ada satu jebakan. Calon sponsor besar senilai separuh target membuat ramalanmu tampak aman. Padahal nasibnya hanya dua: jadi atau tidak. Rata-ratanya indah, kenyataannya **tidak pernah berada di tengah**.`,
    istilah: [
      { awam: 'calon pembeli', teknis: 'lead (prospek)' },
      { awam: 'tahap demi tahap menuju pembelian', teknis: 'sales pipeline' },
      { awam: 'nilai dikali peluang, lalu dijumlah', teknis: 'ramalan berbobot (weighted forecast)' },
      { awam: 'angka yang menunjukkan siapa paling mungkin membeli', teknis: 'lead score' },
      { awam: 'porsi yang lanjut ke tahap berikutnya', teknis: 'tingkat konversi' }
    ],
    uji: [
      'Kenapa isi corong 550 juta tidak berarti akan masuk 550 juta?',
      'Kenapa calon yang sudah lama terbuka peluangnya lebih kecil?',
      'Kenapa "membuka email" belum tentu petunjuk yang baik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung ramalan berbobot dengan rentangnya, membaca umur calon, dan menyusun skor dari data lama.',
    alat: ['Catatan calon beserta hasil akhirnya', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Tetapkan tahap menurut tindakan pembeli',
        isi: `"Sudah meminta penawaran" bisa diperiksa. "Tertarik" tidak.` },
      { judul: 'Hitung konversi dari catatan',
        isi: `Bukan dari perasaan tim penjualan.` },
      { judul: 'Ramalkan dengan rentang',
        isi: `Pisahkan calon yang nilainya sangat besar.` },
      { judul: 'Tandai yang terlalu lama',
        isi: `Calon tanpa kabar dua kali waktu biasanya hampir pasti gagal.` },
      { judul: 'Skor dari data, lalu uji',
        isi: `Pada calon yang tidak ikut dipakai menyusun skornya.` }
    ],
    cek: [
      'Setiap tahap punya bukti yang bisa diperiksa',
      'Ramalan disertai rentang, bukan satu angka',
      'Calon yang mati ditutup, tidak dibiarkan terbuka',
      'Skor diuji pada data baru'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — isi corong 550, yang mungkin masuk 95 sampai 345',

  konsep: `
**Peluang dari setiap tahap**

Peluang menang adalah hasil kali konversi semua tahap yang tersisa. Dengan konversi 50%, 60%, 55%, dan 70%, kontak baru hanya berpeluang 12%.

**Memperbaiki corong**

Karena berupa perkalian, menaikkan konversi tahap mana pun sebesar sepersepuluh menaikkan hasil akhir sepersepuluh juga. Jadi perbaiki tahap yang **paling murah** diperbaiki, bukan yang angkanya paling jelek.

**Kecepatan corong**

Nilai per hari = banyak calon × nilai rata-rata × peluang menang / lama proses. Memendekkan proses sama berharganya dengan menambah calon.

**Skor calon**

| Cara | Kelebihan | Kelemahan |
|---|---|---|
| poin buatan tim | cepat, mudah dijelaskan | mencerminkan dugaan |
| dari data lama | terukur | butuh ratusan hasil |
| model (regresi logistik) | menimbang bersama | perlu dirawat |

**Data yang jelek di CRM**

Tim penjualan sering mengisi catatan sekadarnya. Kalau mengisi CRM hanya berguna untuk atasan, isinya akan asal. Buat pengisian sesingkat mungkin dan kembalikan manfaatnya: pengingat, riwayat percakapan, dan daftar siapa yang perlu dihubungi hari ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for t, l in reversed(list(zip(TAHAP, LANJUT))):
    p *= l                       # peluang menang = hasil kali sisanya
    P[t] = p
harap = sum(P[t] * v for t, v in pipa)`,
      penjelasan: `
**Bagian 1**: untuk 5 kemenangan dibutuhkan sekitar 43 kontak.

**Bagian 2**: isi corong 550 juta, ramalan berbobotnya 247, dan simulasi 20.000 kali juga berpusat di 248. Tetapi rentangnya 95 sampai 345. Hampir seluruh ketidakpastian itu berasal dari **satu** calon bernilai 200. Tanpa dia, rentangnya 65 sampai 150.

**Bagian 3**: calon yang masih terbuka di minggu pertama akhirnya menang 51%. Di minggu kesembilan tinggal 13%. Calonnya tidak berubah pikiran; yang serius sudah selesai lebih dulu, jadi yang tersisa kebanyakan memang tidak serius.

**Bagian 4**: "anggaran jelas" membedakan 42% dan 12%, sedangkan "buka email" hampir tidak membedakan (22% dan 19%). Menghubungi 20% teratas mendapat 52% dari semua kemenangan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Corong penjualan: berapa yang akan masuk
# bulan depan, dan calon mana yang dihubungi?
# ============================================
import math
import random

r = random.Random(7)
TAHAP = ["kontak", "cocok", "penawaran", "negosiasi", "menang"]
LANJUT = [.5, .6, .55, .7]                 # peluang ke tahap berikutnya

print("1) Peluang menang dari setiap tahap")
P = {}
p = 1
for t, l in reversed(list(zip(TAHAP, LANJUT))):
    p *= l
    P[t] = p
for t in TAHAP[:-1]:
    print(f"   {t:<10} {P[t]:.0%}")
print(f"   butuh {5 / P['kontak']:.0f} kontak untuk 5 kemenangan")

print("\n2) Ramalan berbobot lawan kenyataan (juta)")
pipa = [("kontak", 10)] * 12 + [("cocok", 15)] * 6 + [
    ("penawaran", 20)] * 4 + [("negosiasi", 30)] * 2 + [("negosiasi", 200)]
total = sum(v for _, v in pipa)
harap = sum(P[t] * v for t, v in pipa)
print(f"   isi corong {total}, ramalan berbobot {harap:.0f}")
h = sorted(sum(v for t, v in pipa if r.random() < P[t])
           for _ in range(20000))
print(f"   simulasi: rata-rata {sum(h) / len(h):.0f}, 10% terburuk <="
      f" {h[2000]}, 10% terbaik >= {h[18000]}")
kecil = [(t, v) for t, v in pipa if v < 200]
k = sorted(sum(v for t, v in kecil if r.random() < P[t])
           for _ in range(20000))
print(f"   tanpa satu calon besar: {k[2000]} sampai {k[18000]}")

print("\n3) Kecepatan: umur calon mengubah peluangnya")
umur = {}
for _ in range(20000):
    serius = r.random() < .4
    for m in range(1, 13):
        umur.setdefault(m, [0, 0])
        umur[m][1] += 1
        if r.random() < (.35 if serius else .03):
            for k in range(1, m + 1):
                umur[k][0] += 1
            break
        if r.random() < .05:
            break
for m in (1, 3, 6, 9):
    a, b = umur[m]
    print(f"   masih terbuka di minggu ke-{m}: akhirnya menang {a / b:.0%}")

print("\n4) Skor calon dari catatan lama")
FITUR = ["minta harga", "dari rekan", "buka email", "anggaran jelas"]
BOBOT = [1.2, 1.5, .1, 1.8]


def calon():
    x = [int(r.random() < q) for q in (.4, .2, .6, .3)]
    z = -3 + sum(a * b for a, b in zip(x, BOBOT))
    return x, int(r.random() < 1 / (1 + math.exp(-z)))


lama, baru = ([calon() for _ in range(n)] for n in (3000, 3000))
dasar = sum(y for _, y in lama) / len(lama)
rasio = []
for i, f in enumerate(FITUR):
    A = [y for x, y in lama if x[i]]
    C = [y for x, y in lama if not x[i]]
    a, c = sum(A) / len(A), sum(C) / len(C)
    rasio.append(a / c)
    print(f"   {f:<15}: menang {a:.0%} kalau ya, {c:.0%} kalau tidak")
baru.sort(key=lambda t: -sum(
    math.log(q) for q, a in zip(rasio, t[0]) if a))
m = sum(y for _, y in baru)
for q in (.1, .2, .5):
    n = int(q * len(baru))
    print(f"   hubungi {q:.0%} teratas: dapat"
          f" {sum(y for _, y in baru[:n]) / m:.0%} dari semua kemenangan")`
  },

  output: `1) Peluang menang dari setiap tahap
   kontak     12%
   cocok      23%
   penawaran  38%
   negosiasi  70%
   butuh 43 kontak untuk 5 kemenangan

2) Ramalan berbobot lawan kenyataan (juta)
   isi corong 550, ramalan berbobot 247
   simulasi: rata-rata 248, 10% terburuk <= 95, 10% terbaik >= 345
   tanpa satu calon besar: 65 sampai 150

3) Kecepatan: umur calon mengubah peluangnya
   masih terbuka di minggu ke-1: akhirnya menang 51%
   masih terbuka di minggu ke-3: akhirnya menang 37%
   masih terbuka di minggu ke-6: akhirnya menang 23%
   masih terbuka di minggu ke-9: akhirnya menang 13%

4) Skor calon dari catatan lama
   minta harga    : menang 32% kalau ya, 14% kalau tidak
   dari rekan     : menang 43% kalau ya, 16% kalau tidak
   buka email     : menang 22% kalau ya, 19% kalau tidak
   anggaran jelas : menang 42% kalau ya, 12% kalau tidak
   hubungi 10% teratas: dapat 28% dari semua kemenangan
   hubungi 20% teratas: dapat 52% dari semua kemenangan
   hubungi 50% teratas: dapat 81% dari semua kemenangan`,

  proyek: [
    {
      nama: 'Berapa UMKM yang harus dihubungi untuk empat klien? (proposal bisnis E-Commerce)',
      isi: `Proposal bisnis di mata kuliah E-Commerce menargetkan sebuah agensi pemasaran digital punya 4 klien di akhir tahun pertama dan 10 di tahun kedua. Yang tidak kami tulis waktu itu: berapa calon yang harus dihubungi.

Untuk catatan ini kuhitung dengan konversi **andaian** yang sama seperti contoh di atas, 12% dari kontak sampai menang:

| Target | Kontak rata-rata | Peluang target tercapai | Kontak supaya 90% yakin |
|---|---|---|---|
| 4 klien | 35 | 59% | **56** |
| 10 klien | 87 | 56% | **121** |

Kolom ketiga yang penting. Menghubungi sebanyak rata-rata yang dibutuhkan hanya memberi peluang sedikit di atas separuh. Supaya cukup yakin, untuk target kecil perlu sekitar 60% lebih banyak.

Hitungan ini juga belum memasukkan klien yang berhenti di tengah tahun. Kalau ada yang berhenti, corongnya harus terus diisi hanya untuk **tetap di tempat**.

Angka 12% itu tebakan. Tetapi rencana yang menuliskan tebakannya bisa diperiksa: setelah 20 kontak pertama, kita sudah punya angka sungguhan untuk menggantinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menjumlah semua isi corong sebagai ramalan.',
      kenapa: 'Sebagian besar calon tidak akan jadi.',
      benar: 'Kalikan dengan peluang tahapnya.'
    },
    {
      salah: 'Melaporkan satu angka ramalan.',
      kenapa: 'Calon besar membuat hasilnya melompat.',
      benar: 'Laporkan rentang dan sebut calon penentunya.'
    },
    {
      salah: 'Membiarkan calon lama tetap terbuka.',
      kenapa: 'Ramalan membengkak dengan harapan kosong.',
      benar: 'Tutup setelah batas waktu yang disepakati.'
    },
    {
      salah: 'Memberi skor tinggi karena sering membuka email.',
      kenapa: 'Pembaca setia belum tentu pembeli.',
      benar: 'Uji dulu ciri mana yang membedakan.'
    }
  ],

  analogi: `Bayangkan **menanam cabai dari biji**.

Tidak semua biji tumbuh, tidak semua bibit selamat, tidak semua tanaman berbuah. Petani yang ingin 20 tanaman berbuah menyemai 60. Ia juga tidak menyiram pot yang sudah tiga minggu tidak bertunas. Dan kalau ia menaruh seluruh harapan pada **satu pohon mangga**, tidak ada gunanya menghitung rata-rata panennya.`,

  latihan: [
    'Naikkan konversi "penawaran" dari 55% menjadi 65%. Berapa kontak yang dihemat untuk 5 kemenangan?',
    'Hitung peluang bahwa hasilnya di bawah 150 pada bagian 2.',
    'Rancang tahap corong untuk pendaftaran anggota himpunan, dengan bukti di setiap tahap.',
    'Tambahkan ciri kelima yang sebenarnya acak. Apakah skornya memburuk?'
  ],
  kunci: [
    {
      petunjuk: 'Hitung peluang dari kontak sampai menang untuk kedua keadaan, lalu 5 dibagi peluang itu.',
      jawab: `- Sekarang: 0,5 × 0,6 × 0,55 × 0,7 = 0,1155 → 5 / 0,1155 = 43,3 → **44 kontak**
- Baru: 0,5 × 0,6 × **0,65** × 0,7 = 0,1365 → 5 / 0,1365 = 36,6 → **37 kontak**
- Yang dihemat: **7 kontak**`,
      bahasa: 'python',
      kode: `import math
K = [.5, .6, .55, .7]; butuh = lambda K: math.ceil(5 / math.prod(K)); print("sekarang", butuh(K), "kontak")
for i, n in enumerate(("kontak", "cocok", "penawaran", "negosiasi")): T = K[:]; T[i] += .1; print(f"{n:<10} {K[i]:.0%} -> {T[i]:.0%}: {butuh(T)} kontak (peluang menang naik {math.prod(T) / math.prod(K) - 1:.0%})")`,
      keluaran: `sekarang 44 kontak
kontak     50% -> 60%: 37 kontak (peluang menang naik 20%)
cocok      60% -> 70%: 38 kontak (peluang menang naik 17%)
penawaran  55% -> 65%: 37 kontak (peluang menang naik 18%)
negosiasi  70% -> 80%: 38 kontak (peluang menang naik 14%)`,
      catatan: `**Naik 10 poin di tahap mana pun tidak sama nilainya.** Yang paling berpengaruh adalah tahap yang konversinya paling **rendah**, karena 10 poin dari 50% adalah kenaikan seperlima, sedangkan dari 70% hanya sepertujuh.

**Tetapi biayanya juga berbeda.** Naik 10 poin di negosiasi mungkin cukup dengan satu contoh kontrak yang lebih jelas.`
    },
    {
      petunjuk: 'Calon besar bernilai 200. Kalau ia menang, hasilnya pasti di atas 150. Jadi hanya satu kejadian yang perlu dihitung.',
      bahasa: 'python',
      kode: `P = {"negosiasi": .7}; P["penawaran"] = .55 * P["negosiasi"]; P["cocok"] = .6 * P["penawaran"]; P["kontak"] = .5 * P["cocok"]
pipa = [("kontak", 10)] * 12 + [("cocok", 15)] * 6 + [("penawaran", 20)] * 4 + [("negosiasi", 30)] * 2 + [("negosiasi", 200)]
def sebaran(pipa):                                                    # peluang tepat untuk setiap jumlah
    D = {0: 1.0}
    for t, v in pipa:
        B = {}
        for s, p in D.items(): B[s] = B.get(s, 0) + p * (1 - P[t]); B[s + v] = B.get(s + v, 0) + p * P[t]
        D = B
    return D
D, K = sebaran(pipa), sebaran(pipa[:-1]); print(f"peluang di bawah 150: {sum(p for s, p in D.items() if s < 150):.1%}"); print(f"   = peluang calon besar gagal (30%) x peluang yang kecil-kecil di bawah 150 ({sum(p for s, p in K.items() if s < 150):.1%})")
print(f"peluang tepat di sekitar ramalan 247 (225 sampai 270): {sum(p for s, p in D.items() if 225 <= s <= 270):.0%}"); print("bentuknya:", ", ".join(f"{a}-{a + 49}: {sum(p for s, p in D.items() if a <= s < a + 50):.0%}" for a in range(0, 450, 50)))`,
      keluaran: `peluang di bawah 150: 26.5%
   = peluang calon besar gagal (30%) x peluang yang kecil-kecil di bawah 150 (88.4%)
peluang tepat di sekitar ramalan 247 (225 sampai 270): 10%
bentuknya: 0-49: 1%, 50-99: 10%, 100-149: 15%, 150-199: 3%, 200-249: 3%, 250-299: 24%, 300-349: 35%, 350-399: 8%, 400-449: 0%`,
      catatan: `**Sekitar seperempat.** Hampir seluruhnya berasal dari satu calon besar yang gagal.

**Lihat bentuknya: ada dua bukit** dengan lembah di antaranya. Ramalan 247 jatuh di tempat yang jarang terjadi. Kalau kamu melaporkan "sekitar 247", kemungkinan besar kamu meleset jauh, ke atas atau ke bawah.

**Laporkan sebagai dua cerita:** "sekitar 105 kalau calon besar batal, sekitar 305 kalau jadi". Pemilik usaha bisa menyiapkan rencana untuk keduanya.`
    },
    {
      petunjuk: 'Setiap tahap harus punya bukti yang bisa dilihat orang lain, bukan perasaan panitia.',
      jawab: `| Tahap | Bukti (kalau tidak ada, belum masuk tahap ini) | Yang dikerjakan panitia |
|---|---|---|
| tahu | mengisi buku tamu di stan atau mengeklik tautan | kirim satu pesan berisi jadwal |
| tertarik | datang ke sesi perkenalan (tercatat hadir) | kenalkan ke satu anggota aktif |
| mendaftar | formulir lengkap | beri kepastian jadwal wawancara dalam 2 hari |
| wawancara | hadir di wawancara | kabari hasilnya pada tanggal yang dijanjikan |
| menjadi anggota | hadir di **pertemuan pertama** | beri tugas kecil bersama orang lain |

**Kenapa "menjadi anggota" bukan "diterima"?** Karena banyak yang diterima lalu tidak pernah datang. Kalau berhenti menghitung di "diterima", kebocoran terbesar tidak terlihat.

**Angka yang dicatat setiap tahun:** berapa yang masuk ke setiap tahap, dan berapa hari ia tinggal di sana.

**Contoh membacanya:** dari 200 yang tahu, 120 tertarik, 60 mendaftar, 55 wawancara, 20 datang di pertemuan pertama. Yang harus dibenahi adalah sambutan setelah diterima, bukan posternya.

**Bedanya dengan penjualan:** tujuan himpunan bukan memenangkan sebanyak mungkin orang. Orang yang mundur karena tahu ini bukan tempatnya adalah hasil yang baik juga.`
    },
    {
      petunjuk: 'Coba dengan banyak catatan lama, lalu dengan sedikit. Ciri acak hanya berbahaya kalau rasionya meleset jauh dari 1.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(7); BOBOT = [1.2, 1.5, .1, 1.8]
def calon(): x = [int(r.random() < q) for q in (.4, .2, .6, .3, .5)]; return x, int(r.random() < 1 / (1 + math.exp(3 - sum(a * b for a, b in zip(x, BOBOT)))))
def rasio(L, i): A, C = [y for x, y in L if x[i]], [y for x, y in L if not x[i]]; return ((sum(A) + .5) / (len(A) + 1)) / ((sum(C) + .5) / (len(C) + 1))
baru = [calon() for _ in range(6000)]; m = sum(y for _, y in baru)
def dapat(L, n): W = [math.log(rasio(L, i)) for i in range(n)]; U = sorted(baru, key=lambda t: -sum(w for w, a in zip(W, t[0]) if a)); return sum(y for _, y in U[:1200]) / m
print("catatan lama   rasio ciri acak (terkecil-terbesar)   menang di 20% teratas: 4 ciri, 5 ciri")
for n in (40, 200, 3000): H = [[calon() for _ in range(n)] for _ in range(12)]; R = [rasio(L, 4) for L in H]; print(f"{n:>12}   {min(R):>14.2f} - {max(R):<18.2f}   {sum(dapat(L, 4) for L in H) / 12:>28.1%}, {sum(dapat(L, 5) for L in H) / 12:.1%}")`,
      keluaran: `catatan lama   rasio ciri acak (terkecil-terbesar)   menang di 20% teratas: 4 ciri, 5 ciri
          40             0.50 - 1.52                                        39.6%, 39.0%
         200             0.66 - 1.59                                        48.7%, 47.8%
        3000             0.80 - 1.13                                        50.8%, 50.9%`,
      catatan: `**Dengan catatan yang banyak, hampir tidak ada bedanya.** Rasionya mendekati 1, jadi bobotnya mendekati nol dan ciri itu tidak ikut berbicara.

**Dengan catatan sedikit, skornya memburuk, tetapi tipis:** kurang dari satu persen. Rasionya memang bisa meleset sampai 0,5 atau 1,5, tetapi empat ciri lain masih lebih kuat.

**Yang jauh lebih merugikan adalah catatannya yang sedikit.** Dari 3.000 catatan ke 40, hasilnya turun dari 51% menjadi 40%, dengan atau tanpa ciri acak. Kalau yang kamu tambahkan sepuluh ciri acak, bukan satu, barulah pengaruhnya terasa.

**Kebiasaan yang aman:** sebelum memakai sebuah ciri, tanyakan dua hal. Apakah masuk akal? Dan apakah rasionya tetap sama kalau catatan lama dibelah dua?`
    }
  ]
});

TOPICS.push({
  id: 'crm-nilai-pelanggan',
  judul: 'Masa Bertahan & Nilai Umur Pelanggan',
  kategori: 'crm',
  tag: ['customer lifetime value', 'CLV', 'kaplan-meier', 'retensi', 'data tersensor', 'analisis ketahanan', 'churn'],
  ringkas: 'Menaksir berapa lama pelanggan bertahan ketika sebagian besar belum pergi, dan kenapa rata-rata biasa bisa salah lebih dari separuh.',

  fungsi: `**Mengetahui berapa yang pantas dikeluarkan untuk mendapat dan mempertahankan satu pelanggan.**

Terpakai di:

- **Layanan berlangganan** — internet, aplikasi, kursus
- **Anggaran iklan** — batas biaya akuisisi yang masuk akal
- **Menilai usaha** — nilai pelanggan yang sudah ada
- **Di luar bisnis** — asal metodenya adalah penelitian medis dan keandalan mesin`,

  feynman: {
    inti: `Berapa lama rata-rata orang tinggal di kosmu? Kamu bertanya kepada yang **sudah pindah**, dan jawabannya 4 bulan. Aneh, karena tetanggamu sudah tiga tahun di sini.

Masalahnya, kamu hanya bertanya kepada yang pergi. Yang betah tidak ikut terhitung, justru karena mereka betah.

Orang yang masih tinggal juga memberi keterangan. Kita belum tahu kapan mereka pergi, tetapi kita tahu mereka **bertahan paling sedikit sekian lama**. Keterangan setengah itu jangan dibuang. Hitung bulan demi bulan: dari yang masih ada, berapa yang pergi?`,
    istilah: [
      { awam: 'nilai semua laba dari satu pelanggan', teknis: 'customer lifetime value (CLV)' },
      { awam: 'baru diketahui sebagian karena belum selesai', teknis: 'data tersensor (censored)' },
      { awam: 'peluang masih bertahan setelah waktu t', teknis: 'fungsi ketahanan (survival)' },
      { awam: 'taksiran ketahanan bulan demi bulan', teknis: 'Kaplan-Meier' },
      { awam: 'uang nanti dihargai lebih kecil', teknis: 'diskonto' }
    ],
    uji: [
      'Kenapa merata-ratakan pelanggan yang sudah pergi memberi angka terlalu kecil?',
      'Kenapa retensi naik seiring umur pelanggan, walau tidak ada yang berubah pikiran?',
      'Kapan pelanggan lama bernilai lebih daripada yang baru?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kurva ketahanan dari data yang belum lengkap dan mengubahnya menjadi nilai pelanggan.',
    alat: ['Tanggal mulai dan tanggal berhenti', 'Python atau lembar kerja'],
    langkah: [
      { judul: 'Tentukan arti "pergi"',
        isi: `Berlangganan: berhenti membayar. Toko biasa: tidak kembali selama sekian kali jeda normalnya.` },
      { judul: 'Catat dua angka per orang',
        isi: `Lama teramati, dan apakah sudah pergi.` },
      { judul: 'Hitung per bulan',
        isi: `Yang pergi dibagi yang masih berisiko. Kalikan sisanya.` },
      { judul: 'Kalikan dengan laba, bukan omzet',
        isi: `Kurangi biaya melayaninya.` },
      { judul: 'Diskonto dan batasi waktunya',
        isi: `Dua atau tiga tahun cukup; lebih jauh hanya tebakan.` }
    ],
    cek: [
      'Pelanggan yang masih aktif ikut dihitung',
      'Nilai dihitung dari laba',
      'Jangka waktunya disebut',
      'Taksiran dibandingkan dengan kohort lama'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 3,8 bulan atau 8,3 bulan?',

  konsep: `
**Kaplan-Meier**

S(t) = hasil kali (1 − pergi / berisiko) untuk setiap bulan sampai t. Orang yang belum pergi tetap dihitung sebagai berisiko sampai bulan terakhir ia teramati, lalu keluar dari hitungan tanpa dianggap pergi.

Syaratnya: orang yang belum selesai diamati tidak berbeda dari yang lain. Kalau pelanggan baru datang dari iklan yang kualitasnya lebih rendah, kurvanya menipu.

**Rumus CLV sederhana**

Dengan laba m, retensi tetap r, dan bunga d per periode: CLV = m × (1 + d) / (1 + d − r). Mudah, tetapi menganggap retensi **tidak pernah berubah**.

**Kenapa retensi naik**

Pelanggan tidak sama. Yang tidak cocok pergi lebih dulu, dan yang tersisa memang betah. Tidak ada yang menjadi lebih setia; susunan kelompoknya yang berubah. Fader dan Hardie memodelkannya dengan memberi setiap orang peluang berhenti sendiri dari sebaran Beta.

**Memakai CLV**

- **Batas biaya akuisisi** — harus jauh di bawah CLV; pegangan umum sepertiganya
- **Waktu balik modal** — berapa bulan sampai biaya akuisisi tertutup
- **Prioritas** — siapa yang layak dihubungi sendiri

CLV adalah **ramalan**, bukan sifat seseorang. Menolak melayani orang karena skor CLV-nya rendah bisa tidak adil dan membuat skornya benar dengan sendirinya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for t in range(1, sampai + 1):
    risiko = sum(a >= t for a, _, _ in O)        # masih teramati
    mati = sum(a == t and d for a, d, _ in O)    # pergi tepat bulan ini
    s *= 1 - mati / risiko if risiko else 1`,
      penjelasan: `
**Bagian 1**: rata-rata dari yang sudah pergi 3,8 bulan. Yang sebenarnya, dibatasi 24 bulan, **8,3**.

**Bagian 2**: Kaplan-Meier menaksir hampir tepat di setiap titik, walaupun 621 dari 2.000 orang belum pergi. Rata-ratanya juga 8,3.

**Bagian 3**: 76% bertahan setelah bulan pertama, tetapi 93% dari yang sudah 22 bulan bertahan sebulan lagi.

**Bagian 4**: kalau retensi bulan pertama dianggap berlaku selamanya, nilai pelanggan hanya Rp201 ribu. Yang sebenarnya Rp385 ribu. Usaha yang memakai angka pertama akan menolak iklan yang sebetulnya menguntungkan.

**Bagian 5**: pelanggan yang sudah setahun bernilai Rp462 ribu untuk 12 bulan berikutnya, dibanding Rp278 ribu untuk yang baru masuk.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Berapa lama pelanggan bertahan, dan berapa
# nilainya, kalau sebagian besar belum pergi?
# ============================================
import random

r = random.Random(5)


def lama():
    """Tiap orang punya peluang berhentinya sendiri."""
    p = r.betavariate(.7, 2.1)
    t = 1
    while r.random() > p and t < 400:
        t += 1
    return t


O = []
for _ in range(2000):
    masuk = r.randrange(24)
    t = lama()
    amat = 24 - masuk
    O.append((min(t, amat), t <= amat, t))  # lama, sudah pergi?, asli
print("1) Pelanggan yang belum pergi tidak boleh dibuang")
pergi = [t for t, d, _ in O if d]
print(f"   {len(pergi)} sudah pergi, {len(O) - len(pergi)} masih bertahan")
asli = sorted(t for *_, t in O)
print(f"   rata-rata yang sudah pergi: {sum(pergi) / len(pergi):.1f} bulan")
print(f"   rata-rata sebenarnya (dipotong 24 bulan):"
      f" {sum(min(t, 24) for t in asli) / len(asli):.1f} bulan")


def kaplan_meier(O, sampai):
    s, K = 1, [1]
    for t in range(1, sampai + 1):
        risiko = sum(a >= t for a, _, _ in O)
        mati = sum(a == t and d for a, d, _ in O)
        s *= 1 - mati / risiko if risiko else 1
        K.append(s)
    return K


K = kaplan_meier(O, 24)
print("\n2) Kaplan-Meier lawan kenyataan")
for t in (1, 3, 6, 12, 24):
    print(f"   bertahan > {t:2} bulan: taksiran {K[t]:.0%},"
          f" sebenarnya {sum(a > t for a in asli) / len(asli):.0%}")
print(f"   rata-rata sampai 24 bulan: {sum(K[:24]):.1f}")

print("\n3) Yang bertahan makin setia")
for a, b in ((0, 1), (1, 2), (5, 6), (11, 12), (22, 23)):
    print(f"   bulan {a:2} ke {b:2}: {K[b] / K[a]:.0%} tetap tinggal")

print("\n4) Nilai pelanggan 24 bulan, laba Rp50.000 per bulan")
d = .01                                     # bunga per bulan
nilai = lambda S: sum(50 * s / (1 + d) ** t for t, s in enumerate(S))
tetap = [K[1] ** t for t in range(24)]
rata = 1 - 1 / (sum(min(t, 24) for t in asli) / len(asli))
print(f"   retensi bulan pertama dianggap tetap: Rp{nilai(tetap):.0f} ribu")
print(f"   memakai kurva Kaplan-Meier          : Rp{nilai(K[:24]):.0f} ribu")
print(f"   sebenarnya                          : Rp"
      f"{nilai([sum(a > t for a in asli) / 2000 for t in range(24)]):.0f}"
      " ribu")

print("\n5) Pelanggan lama masih bernilai berapa?")
for u in (0, 3, 12):
    S = [K[u + t] / K[u] for t in range(12)]
    print(f"   sudah {u:2} bulan: 12 bulan berikutnya Rp{nilai(S):.0f} ribu")`
  },

  output: `1) Pelanggan yang belum pergi tidak boleh dibuang
   1379 sudah pergi, 621 masih bertahan
   rata-rata yang sudah pergi: 3.8 bulan
   rata-rata sebenarnya (dipotong 24 bulan): 8.3 bulan

2) Kaplan-Meier lawan kenyataan
   bertahan >  1 bulan: taksiran 76%, sebenarnya 76%
   bertahan >  3 bulan: taksiran 54%, sebenarnya 54%
   bertahan >  6 bulan: taksiran 38%, sebenarnya 38%
   bertahan > 12 bulan: taksiran 26%, sebenarnya 26%
   bertahan > 24 bulan: taksiran 16%, sebenarnya 17%
   rata-rata sampai 24 bulan: 8.3

3) Yang bertahan makin setia
   bulan  0 ke  1: 76% tetap tinggal
   bulan  1 ke  2: 83% tetap tinggal
   bulan  5 ke  6: 89% tetap tinggal
   bulan 11 ke 12: 92% tetap tinggal
   bulan 22 ke 23: 93% tetap tinggal

4) Nilai pelanggan 24 bulan, laba Rp50.000 per bulan
   retensi bulan pertama dianggap tetap: Rp201 ribu
   memakai kurva Kaplan-Meier          : Rp383 ribu
   sebenarnya                          : Rp385 ribu

5) Pelanggan lama masih bernilai berapa?
   sudah  0 bulan: 12 bulan berikutnya Rp278 ribu
   sudah  3 bulan: 12 bulan berikutnya Rp366 ribu
   sudah 12 bulan: 12 bulan berikutnya Rp462 ribu`,

  proyek: [
    {
      nama: 'Kalau pelanggan dihapus, kesetiaan tampak naik (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku punya tombol hapus pelanggan, dan baris itu benar-benar hilang dari basis data. Untuk operasional sehari-hari itu wajar. Untuk menghitung ketahanan, itu masalah: yang biasanya dibersihkan adalah pelanggan yang **sudah lama tidak datang**.

Untuk catatan ini kusimulasikan 20.000 pelanggan buatan, lalu sebagian dari yang sudah pergi dihapus sebelum dihitung:

| Pelanggan pergi yang dihapus | Bertahan lebih dari 6 bulan |
|---|---|
| tidak ada | 37% |
| 30% | 44% |
| 60% | **55%** |

Tidak satu orang pun menjadi lebih setia. Datanya saja yang kehilangan orang-orang yang kecewa. Hal yang sama terjadi pada siapa pun yang mempelajari kesuksesan hanya dari yang masih bertahan.

Cara yang lebih aman adalah **menonaktifkan**, bukan menghapus. Kalau seseorang meminta datanya dihapus, dan itu haknya, hapus nama, nomor, dan alamatnya, tetapi sisakan tanggal mulai dan tanggal terakhirnya tanpa identitas.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Merata-ratakan lama bertahan dari yang sudah pergi.',
      kenapa: 'Yang paling setia tidak ikut dihitung.',
      benar: 'Pakai Kaplan-Meier dengan semua orang.'
    },
    {
      salah: 'Menghitung CLV dari omzet.',
      kenapa: 'Biaya melayaninya diabaikan.',
      benar: 'Pakai laba setelah biaya variabel.'
    },
    {
      salah: 'Memakai retensi bulan pertama untuk selamanya.',
      kenapa: 'Retensi biasanya naik seiring umur.',
      benar: 'Pakai kurva, bukan satu angka.'
    },
    {
      salah: 'Meramal sepuluh tahun ke depan.',
      kenapa: 'Tidak ada data yang mendukungnya.',
      benar: 'Batasi dua atau tiga tahun.'
    }
  ],

  analogi: `Bayangkan menaksir **umur bola lampu** di sebuah gedung.

Kamu mengumpulkan lampu yang sudah putus dan menghitung rata-ratanya: 400 jam. Tetapi di langit-langit masih menyala ratusan lampu yang sudah lebih dari 2.000 jam. Tukang listrik yang cermat mencatat **keduanya**: yang putus dengan umurnya, yang masih menyala dengan tulisan "sudah sekian jam, belum putus". Catatan kedua sama berharganya.`,

  latihan: [
    'Hitung Kaplan-Meier dengan tangan untuk lima orang: 1, 2 (masih aktif), 3, 3, 5 (masih aktif).',
    'Tambahkan biaya melayani Rp15.000 per bulan. Berapa CLV yang baru?',
    'Buat dua kelompok pelanggan dari dua saluran iklan. Apakah kurvanya berbeda?',
    'Untuk toko tanpa langganan, bagaimana kamu menentukan bahwa seseorang sudah "pergi"?'
  ],
  kunci: [
    {
      petunjuk: 'Hanya bulan yang ada kepergiannya yang mengubah kurva. Yang masih aktif tetap dihitung berisiko sampai bulan terakhirnya.',
      jawab: `| Bulan | Berisiko | Pergi | Dikali | S(t) |
|---|---|---|---|---|
| 1 | 5 | 1 | 4/5 | **0,80** |
| 2 | 4 | 0 (satu keluar dari pengamatan) | 1 | 0,80 |
| 3 | 3 | 2 | 1/3 | **0,27** |
| 5 | 1 | 0 | 1 | 0,27 |`,
      bahasa: 'python',
      kode: `O = [(1, 1), (2, 0), (3, 1), (3, 1), (5, 0)]; s = 1                       # (bulan, sudah pergi?)
for t in range(1, 6): risiko, pergi = sum(a >= t for a, _ in O), sum(a == t and d for a, d in O); s *= 1 - pergi / risiko; print(f"bulan {t}: berisiko {risiko}, pergi {pergi}, S = {s:.3f}")
print("yang aktif dibuang         :", round(sum(a > 3 for a, d in O if d) / 3, 3)); print("yang aktif dianggap pergi  :", round(sum(a > 3 for a, _ in O) / 5, 3))`,
      keluaran: `bulan 1: berisiko 5, pergi 1, S = 0.800
bulan 2: berisiko 4, pergi 0, S = 0.800
bulan 3: berisiko 3, pergi 2, S = 0.267
bulan 4: berisiko 1, pergi 0, S = 0.267
bulan 5: berisiko 1, pergi 0, S = 0.267
yang aktif dibuang         : 0.0
yang aktif dianggap pergi  : 0.2`,
      catatan: `**Dua cara yang salah memberi 0 dan 0,20.** Membuang yang masih aktif berarti membuang justru orang-orang yang paling setia.

**Orang kedua berhenti dihitung setelah bulan 2,** bukan karena ia pergi, tetapi karena kita tidak tahu lagi nasibnya. Ia tetap menyumbang keterangan: "sampai bulan 2, ia belum pergi".

**Dengan lima orang, kurvanya sangat kasar.** Satu kepergian mengubahnya puluhan persen.`
    },
    {
      petunjuk: 'Laba bersihnya menjadi 50 − 15 = 35 ribu per bulan. Apakah kurva bertahannya ikut berubah?',
      jawab: '**Kurvanya tetap, jadi CLV-nya hanya dikalikan 35/50:** Rp383 ribu × 0,7 = **Rp268 ribu**.',
      bahasa: 'python',
      kode: `import random
r = random.Random(5); O = []
def lama():
    p, t = r.betavariate(.7, 2.1), 1
    while r.random() > p and t < 400: t += 1
    return t
for _ in range(2000): m = r.randrange(24); t = lama(); O.append((min(t, 24 - m), t <= 24 - m))
K, s = [1], 1
for t in range(1, 25): n = sum(a >= t for a, _ in O); s *= 1 - sum(a == t and d for a, d in O) / n if n else 1; K.append(s)
clv = lambda laba, layan=0, awal=0: sum((laba - layan) * s / 1.01 ** t for t, s in enumerate(K[:24])) - awal
print(f"laba 50, tanpa biaya melayani    : Rp{clv(50):.0f} ribu"); print(f"laba 50, biaya melayani 15       : Rp{clv(50, 15):.0f} ribu"); print(f"laba 12, biaya melayani 15       : Rp{clv(12, 15):.0f} ribu"); print(f"biaya akuisisi paling tinggi (sepertiga CLV): dari Rp{clv(50) / 3:.0f} ribu menjadi Rp{clv(50, 15) / 3:.0f} ribu")`,
      keluaran: `laba 50, tanpa biaya melayani    : Rp383 ribu
laba 50, biaya melayani 15       : Rp268 ribu
laba 12, biaya melayani 15       : Rp-23 ribu
biaya akuisisi paling tinggi (sepertiga CLV): dari Rp128 ribu menjadi Rp89 ribu`,
      catatan: `**Baris ketiga yang perlu diperhatikan.** Pelanggan yang labanya di bawah biaya melayaninya bernilai **negatif**, dan semakin setia ia, semakin besar ruginya.

**Jangan langsung menolak mereka.** Cari dulu kenapa biayanya tinggi: mungkin mereka sering bertanya karena aplikasinya membingungkan. Memperbaiki itu menguntungkan semua orang.

**Batas biaya akuisisi ikut turun.** Kalau iklannya masih memakai angka lama, setiap pelanggan baru dibeli terlalu mahal.`
    },
    {
      petunjuk: 'Hitung dua kurva Kaplan-Meier, lalu uji apakah bedanya bisa muncul dari kebetulan dengan mengacak label salurannya.',
      bahasa: 'python',
      kode: `import random
r = random.Random(5)
def orang(a, b):
    masuk, p, t = r.randrange(12), r.betavariate(a, b), 1
    while r.random() > p and t < 400: t += 1
    return min(t, 12 - masuk), t <= 12 - masuk
A, B = [orang(.7, 3) for _ in range(300)], [orang(.7, 1.3) for _ in range(300)]
def km(O):
    s, K = 1, [1]
    for t in range(1, 11): n = sum(a >= t for a, _ in O); s *= 1 - sum(a == t and d for a, d in O) / n if n else 1; K.append(s)
    return K
beda = lambda P, Q: sum(a - b for a, b in zip(km(P), km(Q))) / 11; a, b = km(A), km(B)
print("bulan        " + "".join(f"{t:>6}" for t in (1, 3, 6, 10))); [print(f"{n:<12} " + "".join(f"{K[t]:>6.0%}" for t in (1, 3, 6, 10))) for n, K in (("dari teman", a), ("iklan video", b))]
semua, asli, lebih = A + B, beda(A, B), 0
for _ in range(299): r.shuffle(semua); lebih += abs(beda(semua[:300], semua[300:])) >= asli
print(f"beda rata-rata {asli:.0%}, p = {(1 + lebih) / 300:.3f}")`,
      keluaran: `bulan             1     3     6    10
dari teman      79%   60%   44%   29%
iklan video     62%   43%   28%   24%
beda rata-rata 13%, p = 0.003`,
      catatan: `**Ya, dan bedanya sudah terlihat sejak bulan pertama.** Mengacak labelnya hampir tidak pernah menghasilkan beda sebesar itu.

**Akibatnya untuk anggaran iklan:** membandingkan "biaya per pelanggan baru" saja menipu. Saluran yang murah bisa membawa orang yang langsung pergi. Bandingkan biaya dengan **CLV per saluran**.

**Hati-hati menyimpulkan sebabnya.** Orang yang datang dari teman memang berbeda sejak awal. Menaikkan anggaran untuk hadiah ajak-teman belum tentu menghasilkan orang yang sama setianya.`
    },
    {
      petunjuk: 'Tanpa langganan, tidak ada tombol "berhenti". Bandingkan jeda sekarang dengan kebiasaan orang itu sendiri.',
      bahasa: 'python',
      kode: `import random
r = random.Random(2); H = []
for _ in range(3000):
    biasa = r.choice([7, 14, 30, 60]); pergi = r.random() < .3; t, K = 0.0, []
    while t < 365: t += r.expovariate(1 / biasa) * .5 + biasa * .5; K.append(t)
    K = [k for k in K if k < (r.uniform(150, 330) if pergi else 365)]
    if len(K) >= 3: H.append((365 - K[-1], sum(b - a for a, b in zip(K, K[1:])) / (len(K) - 1), pergi))
print("aturan                      disebut pergi, padahal masih | sudah pergi, tetapi terlewat")
for nama, f in (("30 hari untuk semua", lambda j, b: j > 30), ("60 hari untuk semua", lambda j, b: j > 60), ("120 hari untuk semua", lambda j, b: j > 120), ("2 x jeda biasanya", lambda j, b: j > 2 * b), ("3 x jeda biasanya", lambda j, b: j > 3 * b)):
    s = [f(j, b) for j, b, p in H if not p]; t = [not f(j, b) for j, b, p in H if p]; print(f"{nama:<27} {sum(s) / len(s):>28.0%} | {sum(t) / len(t):>28.0%}")`,
      keluaran: `aturan                      disebut pergi, padahal masih | sudah pergi, tetapi terlewat
30 hari untuk semua                                  18% |                           0%
60 hari untuk semua                                   6% |                          11%
120 hari untuk semua                                  1% |                          68%
2 x jeda biasanya                                     3% |                          12%
3 x jeda biasanya                                     0% |                          27%`,
      catatan: `**Satu batas untuk semua orang selalu keliru bagi sebagian orang.** Yang biasanya datang dua bulan sekali langsung disebut hilang, sedangkan yang biasanya datang tiap minggu baru ketahuan setelah berbulan-bulan.

**Pakai kebiasaannya sendiri:** kalau jedanya sudah dua kali lipat dari biasanya, ada yang berubah. Dibanding batas 60 hari, yang keliru disebut pergi tinggal separuhnya (3% lawan 6%), dengan yang terlewat hampir sama banyak.

**Untuk pelanggan yang baru datang sekali,** belum ada kebiasaan. Pakai jeda kedatangan kedua dari pelanggan lain sebagai pegangan sementara.

**Dan tanyakan apa gunanya.** Kalau tindakannya hanya mengirim satu pesan ramah, salah menyebut "pergi" tidak merugikan siapa pun.`
    }
  ]
});

TOPICS.push({
  id: 'crm-retensi',
  judul: 'Mempertahankan yang Bisa Dibujuk (Uplift)',
  kategori: 'crm',
  tag: ['churn', 'uplift modeling', 'kelompok kontrol', 'kampanye retensi', 'kupon', 'kausal', 'CRM analitis'],
  ringkas: 'Orang yang paling mungkin pergi belum tentu yang bisa diselamatkan; topik ini memilih sasaran menurut efek tindakan, bukan menurut risikonya.',

  fungsi: `**Memakai anggaran kupon dan telepon pada orang yang keputusannya benar-benar bisa berubah.**

Terpakai di:

- **Kampanye retensi** — operator seluler, layanan berlangganan
- **Promosi** — jangan memberi diskon kepada yang tetap akan membeli
- **Kesehatan masyarakat** — siapa yang datang karena diingatkan?
- **Pendidikan** — bimbingan untuk murid yang paling terbantu`,

  feynman: {
    inti: `Kamu punya sepuluh jam minggu ini untuk membantu teman yang hampir tidak lulus. Siapa yang dipilih?

Ada yang pasti lulus tanpa bantuanmu. Ada yang sudah berhenti datang dan tidak akan berubah. Ada yang malah kesal kalau diajari. Dan ada yang **tinggal didorong sedikit**.

Kalau kamu memilih menurut "siapa paling mungkin gagal", kamu akan menghabiskan waktu pada orang kedua. Pertanyaan yang benar bukan "siapa yang berisiko?", melainkan "untuk siapa bantuanku **mengubah** hasilnya?".`,
    istilah: [
      { awam: 'berhenti menjadi pelanggan', teknis: 'churn' },
      { awam: 'selisih hasil dengan dan tanpa tindakan', teknis: 'uplift (efek tambahan)' },
      { awam: 'orang yang hanya bertahan kalau dibujuk', teknis: 'persuadable' },
      { awam: 'orang yang justru pergi setelah dihubungi', teknis: 'sleeping dog' },
      { awam: 'kelompok yang sengaja tidak diberi apa-apa', teknis: 'kelompok kontrol' }
    ],
    uji: [
      'Kenapa model churn yang sangat tepat bisa membuat kampanye rugi?',
      'Kenapa efek pada satu orang tidak pernah bisa diamati langsung?',
      'Kenapa sebagian pelanggan sengaja tidak diberi kupon?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang uji dengan kelompok kontrol, menaksir efek per kelompok, dan memilih sasaran yang menguntungkan.',
    alat: ['Data kampanye dengan kelompok kontrol acak', 'Python'],
    langkah: [
      { judul: 'Mulai dengan uji acak',
        isi: `Separuh diberi, separuh tidak, dipilih dengan undian.` },
      { judul: 'Hitung efeknya per kelompok ciri',
        isi: `Selisih tingkat pergi antara yang tidak diberi dan yang diberi.` },
      { judul: 'Buang kelompok yang datanya sedikit',
        isi: `Selisih dari 20 orang hampir pasti kebetulan.` },
      { judul: 'Pilih yang efeknya menutup biaya',
        isi: `Efek × laba harus lebih besar dari biaya kupon.` },
      { judul: 'Sisakan kontrol di setiap kampanye',
        isi: `Supaya efeknya tetap bisa diukur nanti.` }
    ],
    cek: [
      'Pembagian kelompoknya acak',
      'Efek dilaporkan bersama ketidakpastiannya',
      'Biaya kupon dihitung untuk semua penerima',
      'Kelompok kontrol tetap ada setelah kampanye rutin'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — risiko tertinggi rugi 124 juta, efek tertinggi untung 105 juta',

  konsep: `
**Empat jenis orang**

| | Pergi kalau dibiarkan | Tinggal kalau dibiarkan |
|---|---|---|
| **tinggal kalau dibujuk** | bisa dibujuk | pasti tinggal |
| **pergi kalau dibujuk** | pasti pergi | jangan diganggu |

Hanya kotak kiri atas yang menghasilkan uang. Dua kotak membuang kupon, dan satu kotak merugikan.

**Kenapa harus acak**

Untuk satu orang, kita hanya melihat salah satu dari dua kemungkinan: diberi atau tidak. Efeknya tidak pernah terlihat. Yang bisa dilihat hanyalah efek **rata-rata** antara dua kelompok yang serupa, dan pembagian acaklah yang membuatnya serupa.

**Cara menaksir uplift**

- **Dua model** — satu untuk yang diberi, satu untuk yang tidak, lalu dikurangkan
- **Satu model dengan ciri "diberi"** — ditebak dua kali
- **Pohon uplift** — membelah menurut perbedaan efek, bukan perbedaan hasil

**Menghitung untungnya**

Laba = banyak yang tertahan × laba per orang − semua penerima × biaya kupon. Biaya dibayar juga untuk orang yang sebetulnya tetap akan tinggal.

**Sebelum membujuk, tanya sebabnya**

Kupon menunda kepergian orang yang kecewa pada layanannya; tidak menyembuhkan. Alasan pergi yang paling sering biasanya bisa diperbaiki untuk semua orang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`R = {c: (rata(v[0]), rata(v[0]) - rata(v[1]))     # (risiko, efek)
     for c, v in T.items() if min(map(len, v)) > 80}
efek = sorted(B, key=lambda o: -R[o[1:]][1])[:n]  # bukan menurut risiko`,
      penjelasan: `
**Bagian 1**: secara rata-rata kupon menahan 4,6%. Angka kecil itu mencampur orang yang sangat terpengaruh dengan yang tidak sama sekali.

**Bagian 2**: orang dengan jeda 3 yang bertanya promo punya risiko 48% dan efek **+28%**. Kelompok jeda 2 yang tidak bertanya promo justru lebih banyak pergi setelah diberi kupon (−5%).

**Bagian 3**: dengan jumlah kupon yang sama, memilih menurut risiko menahan 239 orang, **lebih sedikit daripada memilih acak** (360). Memilih menurut efek menahan 1.763 dan satu-satunya yang untung. Memberi semua orang menahan 1.803, hanya sedikit lebih banyak, dengan kerugian 530 juta.

**Bagian 4**: tanpa kontrol, "19% bertahan setelah diberi kupon" terdengar seperti keberhasilan. Orang serupa tanpa kupon bertahan 16%.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Siapa yang diberi kupon? Yang paling mungkin
# pergi belum tentu yang bisa diselamatkan.
# ============================================
import random

r = random.Random(11)
# (nama, porsi, pergi tanpa kupon, pergi dengan kupon)
JENIS = [("pasti tinggal", .45, .05, .05), ("bisa dibujuk", .20, .50, .20),
         ("pasti pergi", .25, .85, .83), ("jangan diganggu", .10, .20, .40)]


def orang():
    u, j = r.random(), 0
    while u > JENIS[j][1] and j < 3:
        u -= JENIS[j][1]
        j += 1
    # dua ciri yang terlihat: jarak kunjungan dan sering bertanya promo
    jeda = {0: 1, 1: 3, 2: 5, 3: 2}[j] + r.gauss(0, .8)
    promo = {0: .3, 1: .8, 2: .2, 3: .05}[j]
    return j, min(5, max(0, round(jeda))), int(r.random() < promo)


def pergi(j, kupon):
    return int(r.random() < JENIS[j][3 if kupon else 2])


print("1) Rata-rata menyembunyikan empat jenis orang")
A = [(orang(), r.random() < .5) for _ in range(40000)]
A = [(o, k, pergi(o[0], k)) for o, k in A]
rata = lambda L: sum(L) / len(L)
a = rata([y for _, k, y in A if not k])
b = rata([y for _, k, y in A if k])
print(f"   pergi tanpa kupon {a:.1%}, dengan kupon {b:.1%}"
      f" -> kupon menahan {a - b:.1%}")

print("\n2) Menurut ciri yang terlihat")
T = {}
for (j, jeda, promo), k, y in A:
    T.setdefault((jeda, promo), ([], []))[k].append(y)
R = {c: (rata(v[0]), rata(v[0]) - rata(v[1])) for c, v in T.items()
     if min(map(len, v)) > 80}
for c in sorted(R, key=lambda c: -R[c][1])[:3] + sorted(
        R, key=lambda c: R[c][1])[:2]:
    print(f"   jeda {c[0]}, tanya promo {c[1]}: risiko pergi {R[c][0]:.0%},"
          f" efek kupon {R[c][1]:+.0%}")

print("\n3) Memilih 20% dari 40.000 orang baru")
B = [orang() for _ in range(40000)]
B = [o for o in B if o[1:] in R]
n = 8000
acak = r.sample(B, n)
risiko = sorted(B, key=lambda o: -R[o[1:]][0])[:n]
efek = sorted(B, key=lambda o: -R[o[1:]][1])[:n]
tahan = lambda L: sum(JENIS[o[0]][2] - JENIS[o[0]][3] for o in L)
for nama, L in (("acak", acak), ("risiko tertinggi", risiko),
                ("efek tertinggi", efek)):
    t = tahan(L)
    print(f"   {nama:<17}: tertahan {t:5.0f} orang, laba"
          f" Rp{(t * 150 - n * 20) / 1000:6.0f} juta")
t = tahan(B)
print(f"   {'semua orang':<17}: tertahan {t:5.0f} orang, laba"
      f" Rp{(t * 150 - len(B) * 20) / 1000:6.0f} juta")

print("\n4) Tanpa kelompok pembanding")
D = [(o, pergi(o[0], True)) for o in risiko]
print(f"   'yang diberi kupon {1 - rata([y for _, y in D]):.0%} bertahan'")
D = [(o, pergi(o[0], False)) for o in risiko]
print(f"   orang serupa tanpa kupon: {1 - rata([y for _, y in D]):.0%}")`
  },

  output: `1) Rata-rata menyembunyikan empat jenis orang
   pergi tanpa kupon 35.6%, dengan kupon 31.0% -> kupon menahan 4.6%

2) Menurut ciri yang terlihat
   jeda 3, tanya promo 1: risiko pergi 48%, efek kupon +28%
   jeda 4, tanya promo 1: risiko pergi 57%, efek kupon +22%
   jeda 2, tanya promo 1: risiko pergi 29%, efek kupon +13%
   jeda 2, tanya promo 0: risiko pergi 13%, efek kupon -5%
   jeda 0, tanya promo 0: risiko pergi 4%, efek kupon -2%

3) Memilih 20% dari 40.000 orang baru
   acak             : tertahan   360 orang, laba Rp  -106 juta
   risiko tertinggi : tertahan   239 orang, laba Rp  -124 juta
   efek tertinggi   : tertahan  1763 orang, laba Rp   105 juta
   semua orang      : tertahan  1803 orang, laba Rp  -530 juta

4) Tanpa kelompok pembanding
   'yang diberi kupon 19% bertahan'
   orang serupa tanpa kupon: 16%`,

  proyek: [
    {
      nama: 'Bisakah satu outlet laundry menguji programnya? (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku memberi poin kepada semua pelanggan. Apakah poin itu membuat orang kembali? Untuk tahu, sebagian pelanggan harus **tidak** diberi poin, lalu dibandingkan. Untuk catatan ini kuhitung apakah satu outlet punya cukup orang, dengan andaian 35% pelanggan berhenti kalau dibiarkan:

| Orang per kelompok | Beda terkecil yang bisa dikenali |
|---|---|
| 50 | 27 poin persen |
| 100 | 19 poin persen |
| 400 | 9 poin persen |
| 1.500 | 5 poin persen |

Dengan 200 pelanggan, programnya harus menurunkan kepergian dari 35% ke 16% supaya terlihat jelas. Program poin 1% rasanya tidak akan sekuat itu.

Jadi jawabannya: **tidak bisa**, kecuali diuji sangat lama. Itu bukan alasan menebak. Usaha kecil punya cara lain yang sering lebih baik, yaitu bertanya langsung. Lima belas percakapan dengan pelanggan yang lama tidak datang akan memberi alasan yang tidak pernah muncul di tabel mana pun.

Yang perlu dihindari hanya satu: mengumumkan bahwa programnya berhasil karena "banyak anggota yang kembali". Mereka mungkin kembali juga tanpa poin.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyasar orang dengan risiko pergi tertinggi.',
      kenapa: 'Banyak dari mereka sudah tidak bisa diubah.',
      benar: 'Sasar yang efek tindakannya terbesar.'
    },
    {
      salah: 'Menilai kampanye dari berapa yang bertahan.',
      kenapa: 'Sebagian besar memang akan bertahan.',
      benar: 'Bandingkan dengan kelompok kontrol.'
    },
    {
      salah: 'Membiarkan tim memilih siapa yang diberi.',
      kenapa: 'Yang dipilih biasanya yang sudah hampir setuju.',
      benar: 'Undi pembagiannya.'
    },
    {
      salah: 'Menganggap menghubungi orang selalu aman.',
      kenapa: 'Ada yang teringat untuk berhenti karena dihubungi.',
      benar: 'Ukur juga efek yang negatif.'
    }
  ],

  analogi: `Bayangkan **penjaga pantai dengan satu pelampung**.

Ada perenang hebat di tengah laut: jauh, tetapi aman. Ada perahu yang sudah tenggelam: gawat, tetapi terlambat. Ada anak yang baru mulai kelelahan, tidak jauh dari pantai. Kalau pelampung dilempar menurut "siapa paling dalam bahayanya", anak itu tidak kebagian. Penjaga yang baik melemparnya ke tempat pelampung itu **mengubah akhir ceritanya**.`,

  latihan: [
    'Hitung efek minimum supaya kupon Rp20.000 terbayar oleh laba Rp150.000 per orang.',
    'Ubah porsi "jangan diganggu" menjadi 25%. Apa yang terjadi pada hasil "semua orang"?',
    'Kenapa membandingkan anggota dengan bukan anggota tidak sama dengan uji acak?',
    'Rancang uji untuk pesan pengingat di aplikasimu. Siapa yang menjadi kontrol?'
  ],
  kunci: [
    {
      petunjuk: 'Kupon dibayar untuk setiap penerima, sedangkan labanya hanya datang dari yang berhasil ditahan.',
      jawab: 'Efek minimum × 150.000 = 20.000, jadi efek minimum = 20 / 150 = **13,3%**.',
      bahasa: 'python',
      kode: `laba, kupon = 150, 20; print(f"efek minimum {kupon / laba:.1%}")
for efek in (.28, .22, .13, .05, -.02): print(f"efek {efek:+.0%}: laba per 100 penerima Rp{100 * (efek * laba - kupon):+,.0f} ribu", "-> kirim" if efek * laba > kupon else "-> jangan")`,
      keluaran: `efek minimum 13.3%
efek +28%: laba per 100 penerima Rp+2,200 ribu -> kirim
efek +22%: laba per 100 penerima Rp+1,300 ribu -> kirim
efek +13%: laba per 100 penerima Rp-50 ribu -> jangan
efek +5%: laba per 100 penerima Rp-1,250 ribu -> jangan
efek -2%: laba per 100 penerima Rp-2,300 ribu -> jangan`,
      catatan: `**Artinya: dari 100 orang yang diberi kupon, sedikitnya 14 harus bertahan karena kupon itu.** Bukan 14 yang bertahan, tetapi 14 yang **tanpa kupon** akan pergi.

**Dua cara menurunkan ambangnya:** perkecil kuponnya, atau berikan hanya kepada kelompok yang efeknya tinggi.

**Kalau kupon hanya dihitung biayanya saat dipakai,** rumusnya sedikit berubah. Orang yang tidak memakai kupon tidak menghabiskan apa-apa, jadi ambangnya lebih rendah.`
    },
    {
      petunjuk: 'Hitung rata-rata efeknya: porsi × (pergi tanpa kupon − pergi dengan kupon), dijumlahkan untuk keempat jenis.',
      bahasa: 'python',
      kode: `def hitung(porsi, n=40000):
    EFEK = [.05 - .05, .50 - .20, .85 - .83, .20 - .40]; e = sum(p * d for p, d in zip(porsi, EFEK)); print(f"porsi {porsi}: efek rata-rata {e:+.1%}, tertahan {n * e:,.0f} orang, laba Rp{(n * e * 150 - n * 20) / 1000:,.0f} juta")
hitung((.45, .20, .25, .10)); hitung((.30, .20, .25, .25)); hitung((.20, .20, .25, .35))`,
      keluaran: `porsi (0.45, 0.2, 0.25, 0.1): efek rata-rata +4.5%, tertahan 1,800 orang, laba Rp-530 juta
porsi (0.3, 0.2, 0.25, 0.25): efek rata-rata +1.5%, tertahan 600 orang, laba Rp-710 juta
porsi (0.2, 0.2, 0.25, 0.35): efek rata-rata -0.5%, tertahan -200 orang, laba Rp-830 juta`,
      catatan: `**Hasil "semua orang" memburuk lebih jauh.** Yang tertahan turun menjadi sepertiganya, padahal biayanya tetap: semua orang tetap menerima kupon.

**Kalau porsinya terus bertambah,** efek rata-ratanya menjadi negatif: kuponnya **mengusir** lebih banyak orang daripada yang ditahannya.

**Siapa mereka?** Biasanya orang yang lupa bahwa ia masih berlangganan. Pesan "kami ingin kamu tetap di sini" mengingatkannya untuk berhenti.

**Yang memilih menurut efek hampir tidak terpengaruh,** karena kelompok itu memang tidak pernah dipilih.`
    },
    {
      petunjuk: 'Siapa yang mendaftar menjadi anggota? Apakah mereka sudah berbeda **sebelum** mendaftar?',
      jawab: '**Karena anggota memilih dirinya sendiri.** Orang yang memang sering datang lebih mau mendaftar. Bedanya sudah ada sebelum programnya berjalan.',
      bahasa: 'python',
      kode: `import random
r = random.Random(4); O = []
for _ in range(20000): rajin = r.random(); O.append((rajin, r.random() < rajin))                    # makin rajin, makin mau mendaftar
datang = lambda rajin, anggota: sum(r.random() < .1 + .5 * rajin for _ in range(12))                 # programnya sama sekali tidak berpengaruh
rata = lambda L: sum(L) / len(L); A, B = [datang(x, 1) for x, a in O if a], [datang(x, 0) for x, a in O if not a]; print(f"membandingkan anggota dengan bukan anggota: {rata(A):.1f} lawan {rata(B):.1f} kunjungan -> 'programnya menaikkan {rata(A) / rata(B) - 1:.0%}'")
K = [(x, r.random() < .5) for x, _ in O]; A, B = [datang(x, 1) for x, a in K if a], [datang(x, 0) for x, a in K if not a]; print(f"keanggotaan diundi                        : {rata(A):.1f} lawan {rata(B):.1f} kunjungan -> beda {abs(rata(A) / rata(B) - 1):.1%}")`,
      keluaran: `membandingkan anggota dengan bukan anggota: 5.2 lawan 3.2 kunjungan -> 'programnya menaikkan 62%'
keanggotaan diundi                        : 4.2 lawan 4.2 kunjungan -> beda 0.5%`,
      catatan: `**Di sini programnya sengaja dibuat tidak berpengaruh sama sekali,** tetapi perbandingan pertama tetap "membuktikan" keberhasilannya.

**Undian membuat kedua kelompok serupa** dalam segala hal, termasuk hal yang tidak pernah kamu ukur.

**Kalau tidak bisa mengundi,** bandingkan orang yang sama sebelum dan sesudah mendaftar, dengan perubahan yang dialami bukan anggota pada waktu yang sama. Itu lebih baik, walaupun tetap tidak sekuat undian.`
    },
    {
      petunjuk: 'Undi per orang, tentukan ukurannya sebelum mulai, dan biarkan sebagian orang tidak menerima apa-apa.',
      jawab: `**Contoh:** pengingat "cucianmu sudah siap diambil" yang dikirim sehari setelah selesai.

| Yang ditentukan sebelum mulai | Isinya |
|---|---|
| Pertanyaan | apakah pengingat mempercepat pengambilan? |
| Yang diundi | pelanggan, bukan pesanan. Orang yang sama selalu di kelompok yang sama |
| **Kontrol** | setengah pelanggan, yang tetap menerima pemberitahuan "sudah siap" seperti biasa, tetapi **tanpa** pengingat tambahan |
| Ukuran utama | persen pesanan yang diambil dalam 2 hari |
| Penjaga | berapa yang mematikan pemberitahuan |
| Lama | 4 minggu, tanpa mengintip lalu berhenti lebih awal |

**Kontrolnya bukan "tidak diberi tahu apa-apa".** Yang diuji adalah **tambahan** pengingatnya, jadi semua hal lain harus sama.

**Apakah adil bagi kelompok kontrol?** Ya, karena kita memang belum tahu apakah pengingat itu menolong atau mengganggu. Kalau sudah tahu, tidak perlu diuji.

**Setelah selesai:** lihat juga siapa yang paling terpengaruh. Mungkin hanya pelanggan baru yang membutuhkannya.`
    }
  ]
});

TOPICS.push({
  id: 'crm-layanan',
  judul: 'Layanan Pelanggan: Tiket, SLA & Kepuasan',
  kategori: 'crm',
  tag: ['customer service', 'SLA', 'tiket', 'NPS', 'CSAT', 'survei kepuasan', 'helpdesk'],
  ringkas: 'Mengatur urutan tiket supaya janji waktunya ditepati, dan membaca angka kepuasan tanpa tertipu oleh siapa yang menjawab.',

  fungsi: `**Menepati janji kepada pelanggan dengan petugas yang terbatas, dan mengetahui keadaan sebenarnya dari survei yang tidak sempurna.**

Terpakai di:

- **Meja bantuan** — email, obrolan, telepon
- **Dukungan TI di kampus** — gangguan jaringan atau lupa sandi?
- **Bengkel dan laundry** — selesai pada waktu yang dijanjikan
- **Laporan kepuasan** — NPS, CSAT, ulasan bintang`,

  feynman: {
    inti: `Di unit gawat darurat, pasien tidak dilayani menurut siapa yang datang duluan. Orang yang sesak napas masuk sebelum orang yang keseleo, dan tidak ada yang protes.

Meja layanan juga begitu, hanya sering lupa. Tiket "toko saya tidak bisa menerima pembayaran" mengantre di belakang tiga pertanyaan tentang jam buka.

Lalu soal kepuasan. Kapan terakhir kali kamu mengisi survei? Mungkin saat **kesal**. Orang yang puas menutup halamannya dan melanjutkan hidup. Jadi survei lebih banyak mendengar yang marah.`,
    istilah: [
      { awam: 'janji waktu yang tertulis', teknis: 'SLA (service level agreement)' },
      { awam: 'urutan menurut gawatnya', teknis: 'triase (prioritas)' },
      { awam: 'selesai dalam satu kali kontak', teknis: 'first contact resolution' },
      { awam: 'promotor dikurangi pengkritik', teknis: 'NPS (Net Promoter Score)' },
      { awam: 'yang menjawab berbeda dari yang diam', teknis: 'bias tidak menjawab' }
    ],
    uji: [
      'Kenapa mengerjakan menurut urutan datang bisa melanggar banyak janji?',
      'Kenapa rata-rata waktu tunggu menyembunyikan masalah?',
      'Kenapa NPS dari 30 jawaban hampir tidak berarti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih aturan antrean, melaporkan ekor waktu tunggu, dan menghitung ketidakpastian NPS.',
    alat: ['Catatan tiket dengan waktu masuk dan selesai', 'Python'],
    langkah: [
      { judul: 'Golongkan menurut akibatnya',
        isi: `Darurat berarti pelanggan berhenti bekerja, bukan pelanggan paling marah.` },
      { judul: 'Janjikan waktu per golongan',
        isi: `Janji yang bisa ditepati lebih baik daripada yang indah.` },
      { judul: 'Urutkan menurut batas waktunya',
        isi: `Ini otomatis menyeimbangkan yang darurat dan yang lama menunggu.` },
      { judul: 'Laporkan persentil',
        isi: `"95% selesai dalam 4 jam" lebih jujur daripada rata-rata.` },
      { judul: 'Cari penyebab tiketnya',
        isi: `Tiket yang sama 50 kali adalah cacat produk, bukan pekerjaan layanan.` }
    ],
    cek: [
      'Setiap tiket punya batas waktu',
      'Tiket ringan tidak menunggu selamanya',
      'Kepuasan dilaporkan dengan jumlah jawabannya',
      'Penyebab berulang diteruskan ke pembuat produk'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — petugas sama, tiket sama, janji darurat 46% menjadi 98%',

  konsep: `
**Aturan antrean**

| Aturan | Baik untuk | Risiko |
|---|---|---|
| datang duluan | terasa adil | yang darurat menunggu |
| prioritas tetap | darurat cepat | yang ringan terlantar |
| batas waktu terdekat | semua janji | yang longgar menunggu lama |

Tidak ada yang membuat petugas bekerja lebih cepat. Yang berubah hanya **siapa** yang menunggu. Hubungan antara kesibukan dan lamanya antrean dibahas di Analisa Kinerja Sistem.

**Ukuran layanan**

- **Waktu respons pertama** — pelanggan tahu ia didengar
- **Waktu selesai** — masalahnya benar-benar hilang
- **Selesai sekali kontak** — sering paling berhubungan dengan kepuasan
- **Tiket dibuka lagi** — penjaga supaya tiket tidak asal ditutup

**NPS**

"Seberapa mungkin kamu merekomendasikan kami, 0 sampai 10?" Skor 9–10 promotor, 0–6 pengkritik, dan NPS adalah selisih persentasenya. Ketidakpastiannya besar karena jawabannya dijadikan tiga kelompok. NPS yang sama bisa berasal dari dua keadaan yang sangat berbeda.

**Kalau sebuah ukuran menjadi target**

Petugas yang dinilai dari lamanya telepon akan menutup telepon lebih cepat. Pakai beberapa ukuran yang saling mengimbangi, dan baca percakapannya, bukan hanya angkanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`URUT = [("datang duluan", lambda t: t[0]),
        ("darurat dulu", lambda t: (t[1] != "darurat", t[0])),
        ("batas waktu terdekat", lambda t: t[0] + JENIS[t[1]][2])]`,
      penjelasan: `
**Bagian 1**: dengan tiga petugas yang sama, tiket darurat selesai rata-rata 83 menit menurut urutan datang, dan 18 menit kalau didahulukan. Janji satu jamnya ditepati 98%, bukan 46%. Dengan "batas waktu terdekat", tiket biasa ikut membaik (35 menit), dan bebannya dipindahkan ke pertanyaan ringan (359 menit) yang memang dijanjikan 24 jam.

**Bagian 2**: median 63 menit terdengar baik, tetapi satu dari dua puluh menunggu lebih dari 205 menit.

**Bagian 3**: dua toko dengan NPS 20 punya keadaan berbeda; toko B punya 35% pengkritik. Dengan 30 jawaban, NPS 20 berarti antara −7 dan 47.

**Bagian 4**: 80% pelanggan puas, tetapi survei melaporkan **52%**, karena yang kecewa empat kali lebih rajin menjawab. Menambah jawaban tidak memperbaikinya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Meja layanan: urutan mengerjakan tiket, janji
# waktu, dan membaca angka kepuasan.
# ============================================
import heapq
import math
import random

r = random.Random(9)
# jenis: (porsi, rata-rata menit, janji menit)
JENIS = {"darurat": (.1, 15, 60), "biasa": (.6, 12, 480),
         "tanya": (.3, 5, 1440)}


def tiket(n, laju):
    t, L = 0, []
    for i in range(n):
        t += r.expovariate(laju)
        u = r.random()
        j = "darurat" if u < .1 else "biasa" if u < .7 else "tanya"
        L.append((t, j, r.expovariate(1 / JENIS[j][1])))
    return L


def layani(L, petugas, kunci):
    """kunci menentukan siapa yang diambil berikutnya."""
    bebas = [0.0] * petugas
    antre, i, H = [], 0, []
    while i < len(L) or antre:
        s = heapq.heappop(bebas)
        if not antre and i < len(L):
            s = max(s, L[i][0])
        while i < len(L) and L[i][0] <= s:
            heapq.heappush(antre, (kunci(L[i]), i))
            i += 1
        _, k = heapq.heappop(antre)
        heapq.heappush(bebas, s + L[k][2])
        H.append((L[k][1], s + L[k][2] - L[k][0]))
    return H


print("1) Tiga urutan, petugas dan tiket yang sama")
L = tiket(20000, 3 / 10.9)                 # 3 petugas, sibuk ~92%
URUT = [("datang duluan", lambda t: t[0]),
        ("darurat dulu", lambda t: (t[1] != "darurat", t[0])),
        ("batas waktu terdekat", lambda t: t[0] + JENIS[t[1]][2])]
print("   urutan                 darurat  biasa  tanya  (menit)"
      "   darurat tepat janji")
for nama, k in URUT:
    H = layani(L, 3, k)
    R = {j: [w for a, w in H if a == j] for j in JENIS}
    print(f"   {nama:<22}" + "".join(f"{sum(v) / len(v):7.0f}"
                                     for v in R.values())
          + f"{sum(w <= 60 for w in R['darurat']) / len(R['darurat']):18.0%}")

print("\n2) Rata-rata menyembunyikan ekor")
H = sorted(w for _, w in layani(L, 3, URUT[0][1]))
print(f"   rata-rata {sum(H) / len(H):.0f}, median {H[len(H) // 2]:.0f},"
      f" persentil 95: {H[int(.95 * len(H))]:.0f} menit")

print("\n3) NPS: promotor (9-10) dikurangi pengkritik (0-6)")


def nps(S):
    return 100 * (sum(s >= 9 for s in S) - sum(s <= 6 for s in S)) / len(S)


A = [10] * 40 + [8] * 40 + [3] * 20
B = [10] * 55 + [8] * 10 + [3] * 35
print(f"   toko A {nps(A):.0f}, toko B {nps(B):.0f}, rata-rata skor"
      f" {sum(A) / 100:.1f} dan {sum(B) / 100:.1f}")
for n in (30, 100, 1000):
    p, q = .4, .2
    s = 100 * math.sqrt((p + q - (p - q) ** 2) / n)
    print(f"   {n:4} jawaban: NPS 20 +- {1.96 * s:.0f}")

print("\n4) Siapa yang menjawab survei?")
puas = [r.random() < .8 for _ in range(20000)]
jawab = [p for p in puas if r.random() < (.05 if p else .20)]
print(f"   puas sebenarnya {sum(puas) / len(puas):.0%},"
      f" menurut survei {sum(jawab) / len(jawab):.0%}"
      f" ({len(jawab)} jawaban)")`
  },

  output: `1) Tiga urutan, petugas dan tiket yang sama
   urutan                 darurat  biasa  tanya  (menit)   darurat tepat janji
   datang duluan              83     81     73               46%
   darurat dulu               18     91     84               98%
   batas waktu terdekat       19     35    359               98%

2) Rata-rata menyembunyikan ekor
   rata-rata 79, median 63, persentil 95: 205 menit

3) NPS: promotor (9-10) dikurangi pengkritik (0-6)
   toko A 20, toko B 20, rata-rata skor 7.8 dan 7.3
     30 jawaban: NPS 20 +- 27
    100 jawaban: NPS 20 +- 15
   1000 jawaban: NPS 20 +- 5

4) Siapa yang menjawab survei?
   puas sebenarnya 80%, menurut survei 52% (1660 jawaban)`,

  proyek: [
    {
      nama: 'Janji 24 jam dan 72 jam di laundry (proyek Manajemen Proyek Informatika)',
      isi: `Setiap layanan di aplikasi laundry kelompokku punya perkiraan waktu selesai: reguler 48 jam, express 24 jam, setrika 24 jam, dan bed cover 72 jam. Itu sebuah **SLA**, walaupun kami tidak pernah menyebutnya begitu. Perkiraan selesainya memang tampil di halaman pelacakan. Tetapi daftarnya diurutkan dari pesanan yang **paling baru**, sepuluh per halaman, jadi pesanan tertua justru ada di halaman terakhir.

Untuk catatan ini kusimulasikan satu mesin yang terpakai 93%, dengan pesanan buatan, dan dua cara mengurutkan:

| Terlambat | Datang duluan | Batas waktu terdekat |
|---|---|---|
| express | 7,9% | **0,8%** |
| setrika | 7,9% | 0,8% |
| reguler | 0,7% | 0,8% |
| bed cover | 0,1% | 0,9% |
| semua | 3,5% | **0,8%** |

Layanan express lebih mahal justru karena cepat, dan menurut urutan datang ia bersama setrika yang paling sering ingkar janji. Hanya dengan mengubah **urutan**, keterlambatannya turun sepuluh kali, tanpa mesin baru.

Kabar baiknya, aplikasinya sudah mencatat waktu setiap perubahan status. Jadi persentase tepat janji yang sebenarnya bisa dihitung dari data yang sudah ada, tanpa menambah satu kolom pun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melayani menurut siapa yang paling keras mengeluh.',
      kenapa: 'Orang belajar bahwa marah itu berguna.',
      benar: 'Tentukan golongan dari akibatnya.'
    },
    {
      salah: 'Melaporkan rata-rata waktu selesai.',
      kenapa: 'Sebagian kecil yang menunggu sangat lama tidak terlihat.',
      benar: 'Laporkan median dan persentil 95.'
    },
    {
      salah: 'Membandingkan NPS bulan ini dan bulan lalu dari 40 jawaban.',
      kenapa: 'Selisihnya hampir pasti kebetulan.',
      benar: 'Hitung rentangnya dulu.'
    },
    {
      salah: 'Menutup tiket supaya angkanya bagus.',
      kenapa: 'Pelanggan membuka tiket baru.',
      benar: 'Ukur juga tiket yang dibuka lagi.'
    }
  ],

  analogi: `Bayangkan **dapur restoran dengan banyak pesanan**.

Koki yang baik tidak memasak menurut urutan kertas. Ia melihat mana yang harus keluar bersamaan, mana yang butuh 20 menit, dan meja mana yang sudah lama menunggu. Pemilik yang ingin tahu apakah tamunya senang juga tidak hanya membaca kotak saran, karena yang menulis di sana biasanya **yang sedang kesal**. Ia berdiri sebentar dan melihat piring yang kembali.`,

  latihan: [
    'Tambahkan petugas keempat. Aturan mana yang paling terbantu?',
    'Hitung NPS dan rentangnya untuk 50 jawaban: 25 promotor, 10 pengkritik.',
    'Bagaimana cara memperkirakan kepuasan sebenarnya kalau tahu siapa saja yang tidak menjawab?',
    'Pilih dua ukuran yang saling mengimbangi supaya petugas tidak bisa mengakalinya.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung dulu kesibukannya: tiga petugas terpakai lebih dari 90%. Berapa kalau empat?',
      bahasa: 'python',
      kode: `import heapq, random
r = random.Random(9); JENIS = {"darurat": (15, 60), "biasa": (12, 480), "tanya": (5, 1440)}; L, t = [], 0
for _ in range(20000): t += r.expovariate(3 / 10.9); u = r.random(); j = "darurat" if u < .1 else "biasa" if u < .7 else "tanya"; L.append((t, j, r.expovariate(1 / JENIS[j][0])))
def layani(petugas, kunci):
    bebas, antre, i, H = [0.0] * petugas, [], 0, []
    while i < len(L) or antre:
        s = heapq.heappop(bebas)
        if not antre and i < len(L): s = max(s, L[i][0])
        while i < len(L) and L[i][0] <= s: heapq.heappush(antre, (kunci(L[i]), i)); i += 1
        k = heapq.heappop(antre)[1]; heapq.heappush(bebas, s + L[k][2]); H.append((L[k][1], s + L[k][2] - L[k][0]))
    return H
sibuk = sum(l for *_, l in L) / t; print(f"terpakai: 3 petugas {sibuk / 3:.0%}, 4 petugas {sibuk / 4:.0%}")
for nama, k in (("datang duluan", lambda t: t[0]), ("darurat dulu", lambda t: (t[1] != "darurat", t[0])), ("batas waktu terdekat", lambda t: t[0] + JENIS[t[1]][1])):
    h = []
    for p in (3, 4): H = layani(p, k); D = [w for j, w in H if j == "darurat"]; h.append((sum(w for _, w in H) / len(H), sum(w <= 60 for w in D) / len(D)))
    print(f"{nama:<21} rata-rata {h[0][0]:>3.0f} -> {h[1][0]:>2.0f} menit | darurat tepat janji {h[0][1]:.0%} -> {h[1][1]:.0%}")`,
      keluaran: `terpakai: 3 petugas 95%, 4 petugas 72%
datang duluan         rata-rata  79 -> 14 menit | darurat tepat janji 46% -> 97%
darurat dulu          rata-rata  82 -> 14 menit | darurat tepat janji 98% -> 98%
batas waktu terdekat  rata-rata 131 -> 15 menit | darurat tepat janji 98% -> 98%`,
      catatan: `**"Datang duluan" yang paling terbantu.** Tiket daruratnya tidak lagi terjebak di belakang antrean panjang, karena antreannya hampir hilang.

**Dua aturan lain sudah menepati janji daruratnya sejak awal,** jadi hampir tidak ada yang tersisa untuk diperbaiki di sana. Yang membaik adalah tiket lainnya.

**Dua pelajarannya:**

- Saat petugasnya longgar, urutan hampir tidak penting. Saat petugasnya penuh, urutan menentukan segalanya
- Mengubah urutan itu gratis. Petugas keempat tidak. Coba yang gratis lebih dulu`
    },
    {
      petunjuk: 'NPS = persen promotor − persen pengkritik. Untuk rentangnya, anggap setiap jawaban bernilai +1, 0, atau −1.',
      jawab: `- Promotor 25/50 = 50%, pengkritik 10/50 = 20%
- **NPS = 30**
- Ragam satu jawaban: 0,5 + 0,2 − 0,3² = 0,61
- Simpangan baku rata-ratanya: √(0,61 / 50) = 0,110 → 11 poin
- Rentang 95%: 30 ± 1,96 × 11 = **30 ± 22**, yaitu 8 sampai 52`,
      bahasa: 'python',
      kode: `import math, random
def nps(p, d, n): a, b = p / n, d / n; return 100 * (a - b), 196 * math.sqrt((a + b - (a - b) ** 2) / n)
for n, p, d in ((50, 25, 10), (200, 100, 40), (2000, 1000, 400)): v, s = nps(p, d, n); print(f"{n:>4} jawaban: {v:.0f} +- {s:.0f}")
r = random.Random(1); J = [1] * 25 + [0] * 15 + [-1] * 10; H = sorted(100 * sum(r.choices(J, k=50)) / 50 for _ in range(5000)); print("diperiksa dengan pengambilan ulang:", H[125], "sampai", H[4875])`,
      keluaran: `  50 jawaban: 30 +- 22
 200 jawaban: 30 +- 11
2000 jawaban: 30 +- 3
diperiksa dengan pengambilan ulang: 8.0 sampai 52.0`,
      catatan: `**Jadi "NPS kami naik dari 25 menjadi 30 bulan ini" belum berarti apa-apa** kalau yang menjawab hanya 50 orang.

**Untuk memperkecil rentangnya separuh, butuh empat kali lebih banyak jawaban.**

**Yang sering lebih berguna dari angkanya:** alasan yang ditulis oleh sepuluh pengkritik itu. Sepuluh orang bisa ditelepon dalam satu hari.`
    },
    {
      petunjuk: 'Kelompokkan semua pelanggan (yang menjawab **dan** yang tidak) menurut hal yang diketahui dari keduanya, misalnya lama menunggu.',
      bahasa: 'python',
      kode: `import random
r = random.Random(3); O = []
for _ in range(20000): lama = r.random() < .3; puas = r.random() < (.45 if lama else .95); jawab = r.random() < (.25 if lama else .05); O.append((lama, puas, jawab))
rata = lambda L: sum(L) / len(L); print(f"sebenarnya {rata([p for _, p, _ in O]):.0%} | dari yang menjawab {rata([p for _, p, j in O if j]):.0%}")
K = {l: ([p for a, p, j in O if a == l and j], sum(a == l for a, *_ in O) / 20000) for l in (True, False)}
for l, (P, porsi) in K.items(): print(f"   {'lama menunggu' if l else 'cepat dilayani'}: {porsi:.0%} dari pelanggan, tetapi {len(P) / sum(j for *_, j in O):.0%} dari jawaban; yang puas {rata(P):.0%}")
print(f"ditimbang menurut porsi pelanggan: {sum(rata(P) * w for P, w in K.values()):.0%}")
D = [(p, j) for _, p, j in O]; diam = [p for p, j in D if not j]; s = r.sample(diam, 100); print(f"menelepon 100 orang yang diam: {rata(s):.0%} puas -> gabungan {(sum(p for p, j in D if j) + rata(s) * len(diam)) / 20000:.0%}")`,
      keluaran: `sebenarnya 81% | dari yang menjawab 61%
   lama menunggu: 29% dari pelanggan, tetapi 69% dari jawaban; yang puas 46%
   cepat dilayani: 71% dari pelanggan, tetapi 31% dari jawaban; yang puas 95%
ditimbang menurut porsi pelanggan: 81%
menelepon 100 orang yang diam: 86% puas -> gabungan 83%`,
      catatan: `**Dua cara, dan keduanya berhasil di sini.**

**1. Menimbang.** Yang lama menunggu jauh lebih rajin mengisi survei. Kembalikan porsinya ke porsi pelanggan yang sebenarnya.

**2. Menelepon sebagian yang diam.** Lebih mahal, tetapi tidak butuh anggapan apa pun. Dengan 100 telepon, hasilnya masih bisa meleset sekitar 7%, jadi 83% di sini wajar.

**Batas cara pertama:** ia hanya memperbaiki perbedaan yang **kamu catat**. Kalau di antara orang yang sama-sama cepat dilayani pun yang kecewa lebih rajin menjawab, hasilnya tetap miring.`
    },
    {
      petunjuk: 'Tanyakan: "Kalau aku hanya mengejar angka ini, kecurangan apa yang paling mudah?" Lalu pilih ukuran kedua yang memburuk karenanya.',
      jawab: `**Pasangannya: lama penyelesaian, dan persen tiket yang dibuka lagi dalam 7 hari.**

| Akal-akalan | Lama selesai | Dibuka lagi |
|---|---|---|
| menutup tiket tanpa menyelesaikan | membaik | **memburuk** |
| menahan tiket sampai benar-benar yakin | **memburuk** | membaik |
| menyelesaikannya sungguh-sungguh | membaik | membaik |

Hanya baris terakhir yang membuat keduanya baik.

**Pasangan lain yang setimpal:**

- Banyak tiket per petugas ↔ kepuasan pelanggan yang diundi untuk ditanya
- Cepat menjawab pertama kali ↔ berapa kali pelanggan harus bertanya ulang

**Yang masih bisa diakali:** petugas memilih tiket yang mudah. Karena itu tiketnya dibagikan sistem, bukan dipilih sendiri.

**Dan jangan jadikan angkanya satu-satunya dasar bonus.** Baca lima percakapan setiap minggu. Angka memberi tahu di mana harus melihat, bukan apa yang terjadi.`
    }
  ]
});

TOPICS.push({
  id: 'crm-loyalitas',
  judul: 'Program Loyalitas & Pesan yang Tahu Diri',
  kategori: 'crm',
  tag: ['program loyalitas', 'poin', 'marketing automation', 'breakage', 'izin pemasaran', 'UU PDP', 'buku besar poin'],
  ringkas: 'Merancang program poin yang biayanya diketahui, saldonya bisa diperiksa, dan pesannya tidak membuat orang memblokir nomormu.',

  fungsi: `**Memberi penghargaan kepada pelanggan dengan aturan yang adil bagi mereka dan aman bagi usahanya.**

Terpakai di:

- **Kartu anggota** — kedai kopi, supermarket, maskapai
- **Dompet digital** — cashback dan koin
- **Pesan otomatis** — pengingat, ucapan, ajakan kembali
- **Laporan keuangan** — poin yang belum ditukar adalah kewajiban`,

  feynman: {
    inti: `"Beli sepuluh gratis satu." Kartu stempel itu sederhana, dan sebenarnya sebuah **janji utang**. Setiap stempel berarti toko berutang sepersepuluh gelas kopi.

Selama kartunya di dompet orang, utangnya masih ada. Kalau semua orang datang di hari yang sama membawa kartu penuh, toko harus memberi kopi gratis seharian.

Sebagian kartu akan hilang dan tidak pernah ditukar. Itu mengurangi utangnya, tetapi jangan terlalu gembira: kartu yang hilang sering berarti **orangnya juga hilang**.`,
    istilah: [
      { awam: 'poin yang tidak pernah ditukar', teknis: 'breakage' },
      { awam: 'poin beredar yang masih harus dipenuhi', teknis: 'kewajiban (liability) poin' },
      { awam: 'pesan yang dikirim menurut aturan', teknis: 'marketing automation' },
      { awam: 'paling banyak sekian pesan per minggu', teknis: 'pembatasan frekuensi (frequency cap)' },
      { awam: 'setuju dikirimi, dan bisa mencabutnya', teknis: 'izin (consent)' }
    ],
    uji: [
      'Kenapa poin 1% bisa terasa 0,67% bagi pelanggan yang belanjanya kecil?',
      'Kenapa saldo poin sebaiknya dihitung dari mutasinya?',
      'Kenapa poin yang hangus bukan keuntungan murni?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung biaya program, menjaga buku poin, dan mengatur pesan otomatis dengan izin dan batas.',
    alat: ['Aturan program', 'Riwayat transaksi', 'Python atau lembar kerja'],
    langkah: [
      { judul: 'Tentukan tujuannya',
        isi: `Lebih sering datang, belanja lebih banyak, atau mau memberi data? Satu saja.` },
      { judul: 'Hitung biaya sebenarnya',
        isi: `Termasuk pembulatan dan poin yang tidak ditukar.` },
      { judul: 'Catat setiap mutasi',
        isi: `Dapat, tukar, hangus, koreksi. Saldonya adalah jumlahnya.` },
      { judul: 'Batasi penukaran',
        isi: `Tidak lebih dari saldo, dan tidak lebih dari tagihannya.` },
      { judul: 'Atur pesannya',
        isi: `Periksa izin, batas mingguan, dan jam yang wajar sebelum mengirim.` }
    ],
    cek: [
      'Saldo sama dengan jumlah mutasi',
      'Permintaan yang terulang tidak menambah poin dua kali',
      'Nilai poin beredar diketahui',
      'Berhenti menerima pesan semudah mendaftar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 500 poin hilang untuk potongan Rp21.000',

  konsep: `
**Empat bentuk program**

- **Poin** — fleksibel, sulit dirasakan nilainya
- **Stempel** — mudah dipahami, cocok untuk pembelian seragam
- **Tingkat (tier)** — memberi status, mendorong yang hampir naik
- **Berbayar** — anggota membayar di depan untuk manfaat tetap

Orang makin bersemangat saat **mendekati** hadiahnya. Karena itu kartu yang sudah terisi dua stempel sering lebih cepat selesai daripada kartu kosong yang lebih pendek.

**Buku poin**

Perlakukan seperti buku kas: setiap perubahan satu baris, tidak ada yang diubah atau dihapus. Kolom saldo boleh disimpan supaya cepat, tetapi harus selalu bisa dihitung ulang.

**Poin di laporan keuangan**

Sebagian uang dari penjualan sebenarnya untuk poin yang belum dipenuhi, jadi pendapatannya ditunda sampai poin ditukar atau hangus. Aturannya ada di PSAK 115 (dulu PSAK 72), tentang pendapatan dari kontrak dengan pelanggan.

**Pesan otomatis**

| Pemicu | Pesan yang wajar |
|---|---|
| pesanan siap | pemberitahuan; bukan iklan |
| lama tidak datang | satu ajakan, lalu berhenti |
| poin hampir hangus | pengingat yang membantu |

UU 27/2022 mensyaratkan dasar yang sah untuk memakai data pribadi. Izin menerima kabar pesanan **bukan** izin menerima promosi, dan izin bisa ditarik kapan saja.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def catat(self, kunci, poin, bulan):
    if kunci in self.kunci:            # permintaan terulang
        return False
    if poin < 0 and self.saldo() + poin < 0:
        return False`,
      penjelasan: `
**Bagian 1**: "1 poin senilai Rp100 setiap Rp10.000" tertulis 1%. Karena dibulatkan ke bawah, pembeli kecil hanya menerima 0,67%, sedangkan pembeli besar 0,96%. Program yang tampak rata ternyata lebih murah hati kepada yang belanjanya besar.

**Bagian 2**: nota yang dikirim dua kali hanya dihitung sekali, dan penukaran melebihi saldo ditolak.

**Bagian 3**: tanpa batas tagihan, 500 poin (Rp50.000) habis untuk tagihan Rp21.000. Dengan batas, cukup 210.

**Bagian 4**: setelah dua tahun, 2.000 anggota menyimpan poin senilai Rp6,1 juta. Masa hangus 12 bulan menurunkannya menjadi Rp4,8 juta, dengan 6% poin hangus.

**Bagian 5**: dari empat orang, tidak satu pun dikirimi pada pukul 21. Dua ditunda sampai pagi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Program poin: biaya sebenarnya, buku poin yang
# bisa diperiksa, dan pesan yang tidak mengganggu.
# ============================================
import random

r = random.Random(2)
PER, NILAI = 10000, 100                    # 1 poin per Rp10.000; Rp100
print("1) Hadiah yang tertulis dan yang diterima")
for rata in (15000, 35000, 120000):
    B = [r.uniform(.5, 1.5) * rata for _ in range(20000)]
    p = sum(b // PER for b in B) * NILAI
    print(f"   belanja rata-rata Rp{rata:7,}: janji 1,00%,"
          f" diterima {p / sum(B):.2%}")

print("\n2) Buku poin: saldo harus sama dengan jumlah mutasinya")


class Buku:
    def __init__(self):
        self.mutasi, self.kunci = [], set()

    def catat(self, kunci, poin, bulan):
        if kunci in self.kunci:            # permintaan terulang
            return False
        if poin < 0 and self.saldo() + poin < 0:
            return False
        self.kunci.add(kunci)
        self.mutasi.append((bulan, poin))
        return True

    def saldo(self):
        return sum(p for _, p in self.mutasi)


b = Buku()
print("   nota 1, +12:", b.catat("nota-1", 12, 1))
print("   nota 1 dikirim lagi:", b.catat("nota-1", 12, 1))
print("   tukar 20:", b.catat("tukar-1", -20, 2), "| saldo", b.saldo())


def tukar(tagihan, minta, saldo, batasi):
    """Berapa poin yang terpakai dan berapa nilainya."""
    p = min(minta, saldo)
    if batasi:
        p = min(p, -(-tagihan // NILAI))
    return p, min(tagihan, p * NILAI)


print("\n3) Menukar 500 poin untuk tagihan Rp21.000")
for batas in (False, True):
    p, v = tukar(21000, 500, 500, batas)
    print(f"   {'dengan' if batas else 'tanpa '} batas tagihan: {p} poin"
          f" hilang, dapat potongan Rp{v:,}")

print("\n4) Poin adalah utang: 2.000 anggota, 24 bulan")


def program(hangus):
    terbit = pakai = mati = sisa = 0
    for _ in range(2000):
        aktif, D = r.random() < .5, []     # D: (bulan, poin)
        for m in range(24):
            if hangus:
                mati += sum(p for t, p in D if m - t >= hangus)
                D = [(t, p) for t, p in D if m - t < hangus]
            for _ in range(3 if aktif else r.random() < .4):
                q = int(r.uniform(20000, 60000) // PER)
                terbit += q
                D.append((m, q))
            s = sum(p for _, p in D)
            if s >= 50:
                pakai += s
                D = []
        sisa += sum(p for _, p in D)
    return terbit, pakai, mati, sisa


for h in (0, 12):
    t, p, m, s = program(h)
    print(f"   {'hangus 12 bulan' if h else 'tidak hangus   '}: terbit"
          f" {t:,}, dipakai {p / t:.0%}, hangus {m / t:.0%},"
          f" utang tersisa Rp{s * NILAI:,}")

print("\n5) Pesan: izin dulu, lalu batas")
orang = {"a": (True, 0), "b": (False, 0), "c": (True, 3), "d": (True, 1)}
JAM = 21
for nama, (izin, minggu_ini) in orang.items():
    alasan = ("tidak memberi izin" if not izin else
              "sudah 3 pesan minggu ini" if minggu_ini >= 3 else
              "ditunda ke pukul 08.00" if JAM >= 20 else "kirim")
    print(f"   {nama}: {alasan}")`
  },

  output: `1) Hadiah yang tertulis dan yang diterima
   belanja rata-rata Rp 15,000: janji 1,00%, diterima 0.67%
   belanja rata-rata Rp 35,000: janji 1,00%, diterima 0.86%
   belanja rata-rata Rp120,000: janji 1,00%, diterima 0.96%

2) Buku poin: saldo harus sama dengan jumlah mutasinya
   nota 1, +12: True
   nota 1 dikirim lagi: False
   tukar 20: False | saldo 12

3) Menukar 500 poin untuk tagihan Rp21.000
   tanpa  batas tagihan: 500 poin hilang, dapat potongan Rp21,000
   dengan batas tagihan: 210 poin hilang, dapat potongan Rp21,000

4) Poin adalah utang: 2.000 anggota, 24 bulan
   tidak hangus   : terbit 287,745, dipakai 79%, hangus 0%, utang tersisa Rp6,133,300
   hangus 12 bulan: terbit 289,193, dipakai 78%, hangus 6%, utang tersisa Rp4,798,500

5) Pesan: izin dulu, lalu batas
   a: ditunda ke pukul 08.00
   b: tidak memberi izin
   c: sudah 3 pesan minggu ini
   d: ditunda ke pukul 08.00`,

  proyek: [
    {
      nama: 'Poin laundry: 1% yang jarang benar-benar 1% (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku memberi 1 poin setiap Rp10.000, dan 1 poin bernilai Rp100. Untuk catatan ini kuhitung yang benar-benar diterima pelanggan dengan harga awal di aplikasi dan berat cucian acak 1 sampai 8 kg:

| Layanan | Harga | Poin diterima | Tanpa poin sama sekali |
|---|---|---|---|
| setrika | Rp5.000/kg | 0,77% | 14% pesanan |
| reguler | Rp7.000/kg | 0,84% | 7% pesanan |
| express | Rp12.000/kg | 0,91% | tidak ada |

Lalu kubaca kode penukarannya dan menemukan **satu cacat**. Poin yang dipakai dibatasi oleh saldo, tetapi tidak oleh tagihan. Pelanggan dengan 500 poin yang memakai semuanya untuk tagihan Rp21.000 akan kehilangan 500 poin, padahal cukup 210. Sisanya, senilai Rp29.000, hilang begitu saja.

Perbaikannya satu baris: batasi juga dengan tagihan dibagi nilai poin, dibulatkan ke atas.

Yang sudah baik: setiap perolehan dan penukaran dicatat di tabel mutasi, terpisah dari kolom saldonya. Jadi kalau ada pelanggan yang mengeluh, saldonya **bisa dibuktikan**, dan poin yang terlanjur hilang bisa ditemukan lalu dikembalikan.

Pesan WhatsApp aplikasinya hanya dikirim sekali, saat cucian siap diambil. Itu contoh pesan yang memang ditunggu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan saldo poin tanpa mutasinya.',
      kenapa: 'Kalau pelanggan mengeluh, tidak ada yang bisa dibuktikan.',
      benar: 'Catat setiap perubahan, saldo adalah jumlahnya.'
    },
    {
      salah: 'Memotong semua poin yang diminta.',
      kenapa: 'Poin melebihi tagihan hilang percuma.',
      benar: 'Batasi dengan tagihannya.'
    },
    {
      salah: 'Mengubah nilai poin diam-diam.',
      kenapa: 'Janji lama diingkari, kepercayaan hilang.',
      benar: 'Umumkan lebih dulu, dan berlakukan untuk poin baru.'
    },
    {
      salah: 'Memakai izin notifikasi pesanan untuk promosi.',
      kenapa: 'Tujuannya berbeda dari yang disetujui.',
      benar: 'Minta izin terpisah.'
    }
  ],

  analogi: `Bayangkan **teman yang selalu berkata "nanti kutraktir"**.

Kalau ia benar-benar mentraktir sesekali, kamu senang berteman dengannya. Kalau janjinya menumpuk dan tidak pernah ditepati, setiap janji baru justru menurunkan kepercayaanmu. Dan kalau ia mengirim pesan setiap malam hanya untuk mengingatkan betapa baiknya dia, kamu akan **membisukan** percakapannya. Program loyalitas adalah pertemanan semacam itu, dengan pembukuan.`,

  latihan: [
    'Ubah aturannya menjadi 1 poin per Rp1.000 senilai Rp10. Berapa persen yang diterima pembeli kecil?',
    'Tulis pemeriksa yang membandingkan kolom saldo dengan jumlah mutasi untuk semua pelanggan.',
    'Tentukan apakah poin yang hampir hangus sebaiknya dipakai lebih dulu. Bagaimana mencatatnya?',
    'Baca satu pesan promosi yang kamu terima minggu ini. Apakah cara berhentinya jelas?'
  ],
  kunci: [
    {
      petunjuk: 'Poinnya dibulatkan ke bawah. Seberapa besar uang yang terbuang dari setiap nota sekarang?',
      bahasa: 'python',
      kode: `import random
r = random.Random(2)
def terima(rata, per, nilai): B = [r.uniform(.5, 1.5) * rata for _ in range(20000)]; return sum(b // per for b in B) * nilai / sum(B)
print("belanja rata-rata   1 poin per Rp10.000 (Rp100)   1 poin per Rp1.000 (Rp10)")
for rata in (5000, 15000, 35000, 120000): print(f"Rp{rata:>9,}{terima(rata, 10000, 100):>24.2%}{terima(rata, 1000, 10):>28.2%}")`,
      keluaran: `belanja rata-rata   1 poin per Rp10.000 (Rp100)   1 poin per Rp1.000 (Rp10)
Rp    5,000                   0.00%                       0.90%
Rp   15,000                   0.67%                       0.97%
Rp   35,000                   0.86%                       0.99%
Rp  120,000                   0.96%                       1.00%`,
      catatan: `**Pembeli kecil sekarang menerima sekitar 0,97%,** hampir sama dengan pembeli besar. Sebelumnya hanya 0,67%.

**Janjinya sama, "1% kembali", tetapi yang diterima berbeda.** Pembulatan ke bawah selalu merugikan pembeli kecil, dan merekalah yang paling jarang menyadarinya.

**Ada satu perubahan lagi yang patut dihitung:** biaya programmu naik. Dan "15 poin" terasa lebih banyak daripada "1 poin", walaupun nilainya hampir sama.

**Jalan lain tanpa mengubah aturan:** simpan sisa pembulatannya, lalu tambahkan ke nota berikutnya.`
    },
    {
      petunjuk: 'Satu kueri: jumlahkan mutasi per pelanggan, bandingkan dengan kolom saldo, dan tampilkan hanya yang berbeda.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:"); db.executescript("""CREATE TABLE pelanggan(id INTEGER PRIMARY KEY, saldo INT); CREATE TABLE mutasi(pelanggan INT, kunci TEXT UNIQUE, poin INT);
INSERT INTO pelanggan VALUES(1,30),(2,15),(3,0),(4,20); INSERT INTO mutasi VALUES(1,'n1',12),(1,'n2',18),(2,'n3',25),(2,'t1',-5),(9,'n4',7),(4,'n5',20);""")
q = """SELECT id, saldo, hitung, saldo - hitung AS selisih FROM (SELECT p.id, p.saldo, COALESCE(SUM(m.poin), 0) AS hitung FROM pelanggan p LEFT JOIN mutasi m ON m.pelanggan = p.id GROUP BY p.id) WHERE saldo <> hitung"""
print("tidak cocok (id, saldo, menurut mutasi, selisih):", db.execute(q).fetchall()); print("mutasi tanpa pelanggan:", db.execute("SELECT pelanggan, kunci, poin FROM mutasi WHERE pelanggan NOT IN (SELECT id FROM pelanggan)").fetchall())
db.execute("CREATE TRIGGER ikut AFTER INSERT ON mutasi BEGIN UPDATE pelanggan SET saldo = saldo + NEW.poin WHERE id = NEW.pelanggan; END"); db.execute("INSERT INTO mutasi VALUES(1,'n6',5)"); print("setelah ada pemicu, pelanggan 1:", db.execute("SELECT saldo FROM pelanggan WHERE id=1").fetchone()[0], "| masih tidak cocok:", [b[0] for b in db.execute(q)])`,
      keluaran: `tidak cocok (id, saldo, menurut mutasi, selisih): [(2, 15, 20, -5)]
mutasi tanpa pelanggan: [(9, 'n4', 7)]
setelah ada pemicu, pelanggan 1: 35 | masih tidak cocok: [2]`,
      catatan: `**\`LEFT JOIN\` dan \`COALESCE\` itu perlu.** Tanpanya, pelanggan yang tidak punya mutasi sama sekali tidak pernah diperiksa, padahal bisa jadi saldonya tidak nol.

**Kalau tidak cocok, mana yang dipercaya?** Mutasinya. Tetapi jangan langsung menimpa saldonya. Cari dulu penyebabnya, karena bagian program yang mengubah saldo tanpa mencatat masih ada di sana.

**Jalankan setiap malam,** dan kirim hasilnya hanya kalau tidak kosong.`
    },
    {
      petunjuk: 'Ya, yang paling dekat hangus dipakai dulu. Artinya setiap perolehan poin harus dicatat sebagai kantong sendiri dengan tanggal hangusnya.',
      bahasa: 'python',
      kode: `class Poin:
    def __init__(s): s.kantong, s.pakai = [], []                      # kantong: [hangus di bulan, sisa]
    def dapat(s, bulan, n): s.kantong.append([bulan + 12, n])
    def saldo(s, bulan): return sum(n for h, n in s.kantong if h > bulan)
    def tukar(s, bulan, n, dekat_dulu=True):
        if n > s.saldo(bulan): return False
        for k in sorted((k for k in s.kantong if k[0] > bulan and k[1]), key=lambda k: k[0] if dekat_dulu else -k[0]):
            a = min(n, k[1]); k[1] -= a; n -= a; s.pakai.append((bulan, k[0], a))
            if not n: return True
    def hangus(s, bulan): return sum(n for h, n in s.kantong if h <= bulan)
for cara in (True, False):
    p = Poin(); p.dapat(1, 40); p.dapat(6, 30); p.dapat(11, 50); p.tukar(12, 60, cara); print("yang dekat hangus dulu" if cara else "yang terbaru dulu     ", f"| sisa di bulan 12: {p.saldo(12)}, di bulan 13: {p.saldo(13)}, hangus {p.hangus(13)} | diambil dari kantong {[(f'hangus bulan {h}', a) for _, h, a in p.pakai]}")`,
      keluaran: `yang dekat hangus dulu | sisa di bulan 12: 60, di bulan 13: 60, hangus 0 | diambil dari kantong [('hangus bulan 13', 40), ('hangus bulan 18', 20)]
yang terbaru dulu      | sisa di bulan 12: 60, di bulan 13: 20, hangus 40 | diambil dari kantong [('hangus bulan 23', 50), ('hangus bulan 18', 10)]`,
      catatan: `**Untuk pelanggan, bedanya 40 poin.** Kalau yang terbaru dipakai dulu, poin lamanya diam-diam hangus sebulan kemudian, dan ia merasa ditipu.

**Catat dari kantong mana setiap penukaran diambil.** Kalau pesanannya dibatalkan, poinnya harus kembali ke kantong **asalnya**, dengan tanggal hangus yang lama.

**Yang dikembalikan ke kantong yang sudah hangus** perlu keputusan. Yang ramah: beri tenggang 30 hari.

**Tampilkan tanggalnya di aplikasi:** "40 poin hangus 31 Januari". Itu pengingat yang menolong, bukan iklan.`
    },
    {
      petunjuk: 'Cari empat hal: siapa pengirimnya, kenapa kamu menerimanya, bagaimana berhenti, dan apakah berhentinya sungguhan.',
      jawab: `**Lembar pemeriksaan:**

| Pertanyaan | Jelas | Tidak jelas |
|---|---|---|
| Siapa pengirimnya? | nama toko disebut | hanya nomor tak dikenal |
| Kenapa aku menerimanya? | "karena kamu mendaftar di…" | tidak disebut |
| Bagaimana berhenti? | "balas STOP" atau satu tautan | harus menelepon, atau tidak ada |
| Berapa langkah berhentinya? | satu | masuk akun, cari menu, isi alasan |
| Apakah tenggatnya jujur? | tanggal yang nyata | "HARI INI SAJA", setiap minggu |

**Contoh temuan:** pesan dari sebuah toko daring berisi diskon dan tautan, tanpa cara berhenti. Di aplikasinya, pengaturannya ada di menu keempat, dan pilihannya "nonaktifkan semua" termasuk kabar pengiriman.

**Itulah jebakan yang paling sering:** kabar yang dibutuhkan dan iklan disatukan, sehingga orang terpaksa menerima keduanya.

**Terapkan ke programmu sendiri:** cara berhentinya harus **semudah** cara mendaftarnya. Dan setelah berhenti, kirim tepat satu pesan: "Baik, kamu tidak akan menerima promo lagi. Kabar pesanan tetap kami kirim."

**Jangan menekan tautan "berhenti" di pesan dari pengirim yang tidak kamu kenal.** Itu bisa menjadi tanda bahwa nomormu aktif.`
    }
  ]
});

TOPICS.push({
  id: 'crm-strategi',
  judul: 'Strategi CRM: Tiga Jenis, RFM & Rekomendasi Silang',
  kategori: 'crm',
  tag: [
    'CRM operasional',
    'CRM analitis',
    'CRM kolaboratif',
    'omnichannel',
    'RFM',
    'segmentasi',
    'cross-selling',
    'market basket',
    'social CRM',
    'implementasi CRM'
  ],
  ringkas: 'Gambaran besar CRM: apa saja bagiannya, siapa yang diutamakan, apa yang ditawarkan, dan kenapa banyak proyeknya gagal.',
  fungsi: `**CRM bukan nama aplikasi. Ia cara memutuskan siapa mendapat perhatian apa, lalu alat untuk melakukannya terus-menerus.**

Terpakai di:

- **Ujian CRM** — tiga jenis CRM dan tahap hubungan pelanggan
- **Usaha kecil** — RFM cukup dengan satu spreadsheet
- **Toko daring** — "yang beli ini juga beli itu"
- **Proyek sistem** — tahu kenapa aplikasinya jadi tetapi tidak dipakai`,
  feynman: {
    inti: `Bayangkan pemilik warung yang hafal pelanggannya.

- Ia **melayani**: mencatat pesanan dan utang. Itu CRM **operasional**.
- Malamnya ia **berpikir**: "Bu Rina sudah sebulan tidak datang." Itu CRM **analitis**.
- Ia **menitip pesan** ke anaknya yang menjaga pagi: "kalau Bu Rina datang, tanyakan kabarnya." Itu CRM **kolaboratif**.

Warung dengan seratus pelanggan bisa melakukannya di kepala. Dengan sepuluh ribu, butuh sistem.

**RFM** adalah tiga pertanyaan pemilik warung: kapan **terakhir** datang, **seberapa sering**, dan **berapa** belanjanya.`,
    istilah: [
      {
        awam: 'mencatat pesanan',
        teknis: 'CRM operasional'
      },
      {
        awam: 'berpikir di malam hari',
        teknis: 'CRM analitis'
      },
      {
        awam: 'menitip pesan ke penjaga pagi',
        teknis: 'CRM kolaboratif'
      },
      {
        awam: 'kapan, seberapa sering, berapa',
        teknis: 'RFM'
      },
      {
        awam: 'yang beli ini juga beli itu',
        teknis: 'cross-selling'
      },
      {
        awam: 'satu percakapan di semua saluran',
        teknis: 'omnichannel'
      }
    ],
    uji: [
      'Apa bedanya multichannel dan omnichannel?',
      'Kenapa "sering dibeli bersama" belum cukup untuk menawarkan barang?',
      'Sebutkan dua penyebab proyek CRM gagal yang bukan soal teknologi.'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membagi pelanggan dengan RFM, memilih tindakan untuk tiap kelompok, dan menilai rekomendasi dengan lift.',
    alat: [
      'Python 3 atau spreadsheet'
    ],
    langkah: [
      {
        judul: 'Tentukan satu tujuan',
        isi: 'Misalnya "menaikkan pembelian kedua", bukan "memasang CRM".'
      },
      {
        judul: 'Hitung RFM',
        isi: 'Beri nilai 1 sampai 3 untuk masing-masing.'
      },
      {
        judul: 'Beri nama kelompoknya',
        isi: 'Setia, baru, mulai menjauh, hilang.'
      },
      {
        judul: 'Tentukan satu tindakan per kelompok',
        isi: 'Yang setia tidak perlu diskon. Ucapan terima kasih cukup.'
      },
      {
        judul: 'Hitung lift pasangan barang',
        isi: 'Buang yang terlalu jarang muncul.'
      },
      {
        judul: 'Samakan catatan antarsaluran',
        isi: 'Keluhan lewat WhatsApp harus terlihat oleh petugas toko.'
      },
      {
        judul: 'Ukur dan hentikan yang tidak berguna',
        isi: 'Selalu sisakan kelompok yang tidak diberi apa-apa sebagai pembanding.'
      }
    ],
    cek: [
      'Setiap kelompok punya tindakan yang berbeda',
      'Rekomendasi memakai lift, bukan hanya jumlah',
      'Ada orang yang bertanggung jawab atas mutu datanya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Tiga jenis CRM**

| Jenis | Isi | Pemakai |
|---|---|---|
| Operasional | otomatisasi penjualan, pemasaran, layanan | petugas depan |
| Analitis | segmentasi, churn, nilai pelanggan | analis |
| Kolaboratif | berbagi informasi antarsaluran dan mitra | semua |

**Tahap hubungan**: menarik (*acquire*), mengembangkan (*enhance*), mempertahankan (*retain*).

**Saluran**

- *Multichannel*: banyak saluran, masing-masing berdiri sendiri
- *Omnichannel*: banyak saluran, **satu riwayat**. Pelanggan tidak mengulang ceritanya.

**Social CRM**: mendengarkan dan menjawab di media sosial. Hati-hati, percakapannya terlihat semua orang.

**Mengukur kaitan barang**

- *Support*: seberapa sering muncul bersama
- *Confidence* A → B: dari yang membeli A, berapa yang membeli B
- **Lift** = confidence ÷ peluang B secara umum. Di atas 1 berarti benar-benar berkaitan.

| Tawaran | Artinya |
|---|---|
| *Cross-sell* | barang pelengkap |
| *Up-sell* | versi yang lebih tinggi |

**Kenapa proyek CRM gagal**

- Dimulai dari memilih aplikasi, bukan dari strategi
- Petugas merasa hanya menambah pekerjaan, sehingga datanya asal isi
- Tidak ada pemilik data, sehingga satu pelanggan tercatat lima kali
- Mengejar hubungan yang tidak diinginkan pelanggan

**Persetujuan**: di UU PDP, memakai data untuk pemasaran butuh dasar yang sah, dan pelanggan bisa menariknya kembali. Sediakan cara berhenti yang mudah.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `n, kopi, gula, minyak = 1000, 300, 800, 40
kopi_gula, kopi_minyak = 240, 30

for nama, bersama, b in (("gula", kopi_gula, gula), ("minyak", kopi_minyak, minyak)):
    conf = bersama / kopi
    print("kopi -> %-6s confidence %.2f  lift %.2f" % (nama, conf, conf / (b / n)))`,
      penjelasan: `Delapan dari sepuluh pembeli kopi membeli gula. Terdengar hebat. Tetapi delapan dari sepuluh **semua orang** juga membeli gula. Lift-nya tepat 1: kopi tidak memberi informasi apa pun.

Minyak hanya dibeli sedikit pembeli kopi, tetapi peluangnya dua setengah kali lipat dibanding orang biasa. Itulah yang layak ditawarkan.

Lift untuk barang yang sangat jarang mudah menipu. Selalu sertakan batas minimum jumlahnya.`
    }
  ],
  kode: {
    python: String.raw`import random
from collections import Counter
from itertools import combinations
random.seed(21)

# ---------- 1. RFM ----------
# (hari sejak terakhir, jumlah kunjungan, total belanja ribuan)
PELANGGAN = {"A": (3, 24, 1900), "B": (5, 2, 90), "C": (75, 20, 1600), "D": (160, 1, 40),
             "E": (12, 9, 700), "F": (90, 15, 2400), "G": (2, 1, 350), "H": (140, 3, 120), "I": (20, 12, 800)}
def tingkat(i, terbalik=False):
    urut = sorted(PELANGGAN, key=lambda p: PELANGGAN[p][i], reverse=terbalik)
    return {p: 1 + 3 * k // len(urut) for k, p in enumerate(urut)}
R, Fr, M = tingkat(0, True), tingkat(1), tingkat(2)
def kelompok(p):
    if R[p] == 3 and Fr[p] == 1: return "baru", "sambut, bantu pembelian kedua"
    if Fr[p] == 3 and R[p] < 3: return "setia yang menjauh", "hubungi langsung, tanyakan sebabnya"
    if Fr[p] == 3: return "setia", "ucapan terima kasih, bukan diskon"
    if R[p] == 1: return "hampir hilang", "satu pesan, lalu berhenti"
    return "biasa", "tawaran pelengkap"
print("== RFM (3 = terbaik) ==")
for p in PELANGGAN: print(p, "R%d F%d M%d" % (R[p], Fr[p], M[p]), "->", ": ".join(kelompok(p)))

# ---------- 2. Kaitan barang ----------
def keranjang():
    k = {"gula"} if random.random() < 0.7 else set()
    if random.random() < 0.3: k |= {"kopi"} | ({"filter"} if random.random() < 0.35 else set())
    if random.random() < 0.4: k |= {"mi"} | ({"telur"} if random.random() < 0.6 else set())
    if random.random() < 0.15: k.add("telur")
    if random.random() < 0.002: k |= {"lilin", "kado"}
    return k
T = [keranjang() for _ in range(3000)]
satu = Counter(x for t in T for x in t); dua = Counter(p for t in T for p in combinations(sorted(t), 2))
def lift(p): return dua[p] * len(T) / (satu[p[0]] * satu[p[1]])
print("\n== Diurutkan menurut jumlah ==")
for p in sorted(dua, key=lambda p: -dua[p])[:3]: print("%-14s bersama %4d  lift %.2f" % ("+".join(p), dua[p], lift(p)))
print("== Diurutkan menurut lift ==")
for p in sorted(dua, key=lift, reverse=True)[:3]: print("%-14s bersama %4d  lift %.2f" % ("+".join(p), dua[p], lift(p)))
print("== Lift, minimal 60 kali bersama ==")
for p in sorted((p for p in dua if dua[p] >= 60), key=lift, reverse=True)[:3]: print("%-14s bersama %4d  lift %.2f" % ("+".join(p), dua[p], lift(p)))`
  },
  output: `== RFM (3 = terbaik) ==
A R3 F3 M3 -> setia: ucapan terima kasih, bukan diskon
B R3 F1 M1 -> baru: sambut, bantu pembelian kedua
C R2 F3 M3 -> setia yang menjauh: hubungi langsung, tanyakan sebabnya
D R1 F1 M1 -> hampir hilang: satu pesan, lalu berhenti
E R2 F2 M2 -> biasa: tawaran pelengkap
F R1 F3 M3 -> setia yang menjauh: hubungi langsung, tanyakan sebabnya
G R3 F1 M2 -> baru: sambut, bantu pembelian kedua
H R1 F2 M1 -> hampir hilang: satu pesan, lalu berhenti
I R2 F2 M2 -> biasa: tawaran pelengkap

== Diurutkan menurut jumlah ==
gula+mi        bersama  802  lift 0.97
mi+telur       bersama  793  lift 1.86
gula+telur     bersama  744  lift 1.00
== Diurutkan menurut lift ==
kado+lilin     bersama   11  lift 272.73
filter+kopi    bersama  320  lift 3.29
mi+telur       bersama  793  lift 1.86
== Lift, minimal 60 kali bersama ==
filter+kopi    bersama  320  lift 3.29
mi+telur       bersama  793  lift 1.86
filter+mi      bersama  134  lift 1.06`,
  proyek: [
    {
      nama: 'Fitur atau kebiasaan? (proyek Manajemen Proyek)',
      isi: `Aplikasi laundry kelompokku menyimpan data pelanggan dan riwayat pesanan, jadi bahan RFM-nya sudah ada: tanggal terakhir, jumlah pesanan, dan total. Yang belum ada adalah **kebiasaan** melihatnya setiap minggu.

Halaman ini membuatku sadar bahwa menambah layar "segmentasi" tidak akan mengubah apa pun kalau tidak ada yang bertugas menghubungi pelanggan yang menjauh. Fiturnya kecil, kebiasaannya yang besar.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memberi diskon terbesar kepada pelanggan paling setia.',
      kenapa: 'Mereka akan membeli juga tanpa diskon, sehingga kamu membayar untuk hal yang sudah kamu punya.',
      benar: 'Beri pelayanan lebih, dan simpan diskon untuk yang bisa dipengaruhi.'
    },
    {
      salah: 'Menawarkan barang yang paling sering dibeli bersama.',
      kenapa: 'Barang yang dibeli semua orang akan selalu muncul.',
      benar: 'Pakai lift dengan batas jumlah minimum.'
    },
    {
      salah: 'Membeli aplikasi CRM lalu mencari kegunaannya.',
      kenapa: 'Petugas mengisi data karena disuruh, dan datanya tidak bisa dipercaya.',
      benar: 'Mulai dari satu masalah dan spreadsheet. Pindah ke aplikasi kalau spreadsheet-nya tidak cukup.'
    }
  ],
  analogi: `Teman yang baik ingat kapan terakhir kita bertemu, tahu kita sering cerita apa, dan tidak meminta kita mengulang dari awal. Itulah CRM yang berhasil.

Teman yang hanya menghubungi saat ingin menjual sesuatu juga "punya data" tentang kita. Itulah CRM yang gagal.`,
  latihan: [
    'Hitung support, confidence, dan lift: 500 transaksi, roti 100, selai 50, keduanya 40.',
    'Buat aturan untuk kelompok "sering datang tetapi belanjanya kecil".',
    'Tulis alur omnichannel untuk keluhan yang dimulai di Instagram dan selesai di toko.',
    'Rancang percobaan kecil untuk mengetahui apakah pesan "kami rindu" benar-benar berguna.'
  ],
  kunci: [
    {
      petunjuk: 'Support dari keduanya, confidence dari yang membeli barang pertama, lift dibandingkan dengan peluang biasa.',
      jawab: `- **Support** = 40 / 500 = **8%**
- **Confidence** roti → selai = 40 / 100 = **40%**
- **Confidence** selai → roti = 40 / 50 = **80%**
- **Lift** = 40% / (50/500) = 40% / 10% = **4**`,
      bahasa: 'python',
      kode: 'n, roti, selai, dua = 500, 100, 50, 40; print("support", dua / n, "| roti -> selai", dua / roti, "| selai -> roti", dua / selai, "| lift", round(dua * n / (roti * selai), 2)); print("kalau tidak ada kaitan, bersama-sama hanya", roti * selai / n, "kali")',
      keluaran: `support 0.08 | roti -> selai 0.4 | selai -> roti 0.8 | lift 4.0
kalau tidak ada kaitan, bersama-sama hanya 10.0 kali`,
      catatan: `**Lift-nya sama dari kedua arah, confidence-nya tidak.** Pembeli selai hampir pasti membeli roti, tetapi pembeli roti belum tentu membeli selai.

**Jadi tawarkan selai kepada pembeli roti,** bukan sebaliknya. Menawarkan roti ke pembeli selai hampir tidak menambah apa-apa: 80% sudah membelinya.

**Lift 4 berarti** pembeli roti empat kali lebih mungkin membeli selai dibanding pelanggan sembarang.`
    },
    {
      petunjuk: 'Kelompok ini F tinggi, M rendah. Di mana aturannya harus ditaruh supaya tidak ditelan oleh aturan "setia"?',
      bahasa: 'python',
      kode: `P = {"A": (3, 24, 1900), "B": (5, 2, 90), "C": (75, 20, 1600), "E": (12, 9, 700), "J": (2, 30, 240), "K": (6, 22, 260), "L": (100, 21, 200), "I": (20, 12, 800), "G": (2, 1, 350)}
def tingkat(i, balik=False): u = sorted(P, key=lambda p: P[p][i], reverse=balik); return {p: 1 + 3 * k // len(u) for k, p in enumerate(u)}
R, F, M = tingkat(0, True), tingkat(1), tingkat(2)
def kelompok(p):
    if F[p] == 3 and M[p] == 1: return "sering datang, belanja kecil", "tawarkan pelengkap atau paket, bukan potongan harga" if R[p] >= 2 else "tanyakan kabarnya, jangan ditawari dulu"
    if F[p] == 3: return "setia", "ucapan terima kasih"
    if R[p] == 3 and F[p] == 1: return "baru", "sambut"
    return "biasa", "-"
for p in P: print(p, f"R{R[p]} F{F[p]} M{M[p]} rata-rata Rp{P[p][2] / P[p][1]:.0f} ribu per kunjungan ->", ": ".join(kelompok(p)))`,
      keluaran: `A R3 F3 M3 rata-rata Rp79 ribu per kunjungan -> setia: ucapan terima kasih
B R2 F1 M1 rata-rata Rp45 ribu per kunjungan -> biasa: -
C R1 F2 M3 rata-rata Rp80 ribu per kunjungan -> biasa: -
E R2 F1 M2 rata-rata Rp78 ribu per kunjungan -> biasa: -
J R3 F3 M1 rata-rata Rp8 ribu per kunjungan -> sering datang, belanja kecil: tawarkan pelengkap atau paket, bukan potongan harga
K R2 F3 M2 rata-rata Rp12 ribu per kunjungan -> setia: ucapan terima kasih
L R1 F2 M1 rata-rata Rp10 ribu per kunjungan -> biasa: -
I R1 F2 M3 rata-rata Rp67 ribu per kunjungan -> biasa: -
G R3 F1 M2 rata-rata Rp350 ribu per kunjungan -> baru: sambut`,
      catatan: `**Aturan yang lebih khusus harus diperiksa lebih dulu.** Kalau "F = 3 → setia" ada di atasnya, kelompok ini tidak pernah muncul.

**K hampir terlewat:** ia 22 kali datang dan hanya Rp12 ribu per kunjungan, tetapi M-nya dihitung dari **total** belanja, sehingga masuk tingkat 2. Untuk kelompok ini, rata-rata per kunjungan adalah ukuran yang lebih tepat.

**Kenapa bukan potongan harga?** Mereka sudah datang tanpa dibujuk. Yang belum terjadi adalah membeli lebih dari satu barang. Paket "kopi + roti" menaikkan belanjanya tanpa menurunkan harga kopinya.

**Tanyakan juga: apakah memang harus dinaikkan?** Mahasiswa yang setiap hari membeli satu kopi mungkin memang hanya mampu itu. Ia meramaikan tempatmu dan mengajak temannya. Jangan membuatnya merasa kurang berharga.`
    },
    {
      petunjuk: 'Tulis setiap langkah dengan dua kolom: apa yang dilakukan pelanggan, dan apa yang tercatat. Ia tidak boleh mengulang ceritanya.',
      jawab: `| Langkah | Pelanggan | Yang tercatat | Siapa |
|---|---|---|---|
| 1 | berkomentar "sepatuku jebol, baru seminggu" | komentar disimpan, status "baru" | petugas media sosial |
| 2 | menerima jawaban: maaf, dan ajakan pindah ke pesan pribadi | waktu jawaban pertama | petugas media sosial |
| 3 | mengirim foto dan nomor pesanan | foto, nomor pesanan; **dihubungkan ke data pelanggan** | petugas media sosial |
| 4 | memilih menukar di toko terdekat | keputusan "tukar", cabang, batas waktu; sepatunya **disisihkan** | layanan pelanggan |
| 5 | datang, hanya menyebut nama atau nomor tiket | petugas toko membuka tiket yang sama | petugas toko |
| 6 | menerima sepatu baru | stok berubah, tiket "selesai" | petugas toko |
| 7 | dua hari kemudian ditanya "sudah nyaman?" | jawabannya; sebab kerusakan dikirim ke bagian mutu | sistem |

**Ujian sebenarnya ada di langkah 5.** Kalau petugas toko berkata "boleh diceritakan masalahnya?", itu bukan omnichannel. Itu dua saluran yang kebetulan milik satu perusahaan.

**Kenapa pindah ke pesan pribadi:** nomor pesanan dan alamat tidak boleh ditulis di kolom komentar. Tetapi jawaban pertamanya tetap di depan umum, supaya orang lain melihat keluhannya ditanggapi.

**Setelah selesai,** tulis kembali di komentar awal: "Terima kasih, sepatunya sudah kami ganti." Jangan meminta komentarnya dihapus.`
    },
    {
      petunjuk: 'Undi, tentukan ukurannya, dan hitung dulu butuh berapa orang supaya bedanya bisa terlihat.',
      jawab: `**Rancangannya:**

- **Siapa:** pelanggan yang jedanya dua kali lipat dari biasanya, dan sudah memberi izin menerima pesan
- **Diundi:** separuh menerima "kami rindu", separuh tidak menerima apa pun
- **Ukuran:** persen yang datang dalam 30 hari, bukan yang membuka pesannya
- **Penjaga:** persen yang berhenti berlangganan pesan`,
      bahasa: 'python',
      kode: `import math, random
def butuh(p, q): return math.ceil((1.96 + .84) ** 2 * (p * (1 - p) + q * (1 - q)) / (p - q) ** 2)
for p, q in ((.05, .08), (.05, .10), (.20, .25)): print(f"dari {p:.0%} menjadi {q:.0%}: {butuh(p, q)} orang per kelompok")
r = random.Random(1); ambil = lambda n, p: sum(r.random() < p for _ in range(n)) / n
def ketahuan(n, p, q): return sum(b - a > 1.96 * math.sqrt((a * (1 - a) + b * (1 - b)) / n + 1e-12) for a, b in ((ambil(n, p), ambil(n, q)) for _ in range(400))) / 400
for n in (100, 400, 1055): print(f"{n:>4} per kelompok: beda 5% lawan 8% ketahuan {ketahuan(n, .05, .08):.0%}")`,
      keluaran: `dari 5% menjadi 8%: 1055 orang per kelompok
dari 5% menjadi 10%: 432 orang per kelompok
dari 20% menjadi 25%: 1090 orang per kelompok
 100 per kelompok: beda 5% lawan 8% ketahuan 15%
 400 per kelompok: beda 5% lawan 8% ketahuan 44%
1055 per kelompok: beda 5% lawan 8% ketahuan 83%`,
      catatan: `**Dengan 100 orang per kelompok, kemungkinan besar kamu menyimpulkan "tidak berguna" padahal berguna.** Hitung ini sebelum mulai, bukan sesudahnya.

**Kalau pelangganmu hanya 200,** uji yang lebih besar bedanya, misalnya telepon langsung, atau kumpulkan selama setahun.

**Kalau ternyata tidak berguna, itu temuan yang baik.** Kamu berhenti mengganggu orang, dan bisa mencari sebab mereka pergi.`
    }
  ]
});
