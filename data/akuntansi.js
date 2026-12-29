/* ============================================================
   akuntansi.js — materi Pengantar Akuntansi
   (IF21A09, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (2 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Weygandt, Kimmel & Kieso, Accounting Principles
     - Horngren, Datar & Rajan, Cost Accounting
     - Standar Akuntansi Keuangan (PSAK), dengan penomoran baru
       yang berlaku sejak 2024: PSAK 201 (dulu 1), 202 (dulu 14),
       207 (dulu 2), dan 216 (dulu 16)
     - SAK EMKM, standar untuk usaha mikro, kecil, dan menengah

   Titik impas, margin, dan arus kas dasar ada di Kewirausahaan,
   NPV dan payback ada di Analisis & Perancangan Sistem; di sini
   tidak diulang. Perpajakan sengaja tidak dibahas karena
   aturannya sering berubah. Catatan ini bahan belajar, bukan
   nasihat keuangan.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, memakai angka BUATAN, dan isi `output` disalin dari
   hasil eksekusinya. Percobaan di "Dari Proyekku" dijalankan
   ulang untuk catatan ini memakai angka atau aturan dari tugas
   kuliah; percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Rekonsiliasi Bank, Kas Kecil, PPN & Utang
   - Jurnal Penutup, Perusahaan Dagang & Siklus Lengkap
   ============================================================ */

TOPICS.push({
  id: 'akun-persamaan',
  judul: 'Persamaan Akuntansi, Debit & Kredit',
  kategori: 'akun',
  tag: ['akuntansi', 'debit', 'kredit', 'persamaan akuntansi', 'aset', 'ekuitas', 'pembukuan berpasangan'],
  ringkas: 'Setiap kejadian keuangan dicatat di dua sisi yang selalu sama besar; dari situ lahir debit, kredit, dan seluruh laporan keuangan.',

  fungsi: `**Mencatat keuangan sedemikian rupa sehingga kesalahan mudah ketahuan dan asal setiap rupiah bisa dijelaskan.**

Terpakai di:

- **Usaha apa pun** — dari warung sampai bank
- **Program kasir dan ERP** — setiap transaksi menghasilkan jurnal
- **Bendahara organisasi** — uang ada berapa, dan dari mana
- **Merancang basis data keuangan** — tabel jurnal yang benar bentuknya`,

  feynman: {
    inti: `Kamu membuka warung dengan tabungan Rp5 juta dan pinjaman dari kakak Rp3 juta. Di laci ada Rp8 juta. Ada dua cara menceritakan uang yang sama: **wujudnya** (Rp8 juta tunai) dan **asalnya** (Rp5 juta milikmu, Rp3 juta milik kakak).

Sekarang kamu membeli kulkas Rp2 juta. Wujudnya berubah: tunai Rp6 juta, kulkas Rp2 juta. Jumlahnya tetap 8, dan asalnya tidak berubah.

Itu saja rahasianya. Apa pun yang terjadi, kedua cerita harus selalu berjumlah sama. Kalau tidak sama, ada yang salah tulis.`,
    istilah: [
      { awam: 'yang dimiliki dan berguna nanti', teknis: 'aset' },
      { awam: 'yang harus dibayar kepada orang lain', teknis: 'liabilitas (utang)' },
      { awam: 'bagian pemilik', teknis: 'ekuitas (modal)' },
      { awam: 'sisi kiri dan sisi kanan catatan', teknis: 'debit dan kredit' },
      { awam: 'pemilik mengambil uang untuk dirinya', teknis: 'prive' }
    ],
    uji: [
      'Kenapa membeli kulkas tunai tidak mengurangi kekayaan?',
      'Kenapa meminjam uang bukan pendapatan?',
      'Kenapa "debit" tidak berarti "bertambah"?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menganalisis satu kejadian, menentukan akun yang berubah, dan menulis jurnalnya dengan seimbang.',
    alat: ['Kertas dan pensil', 'Lembar kerja', 'Python untuk memeriksa'],
    langkah: [
      { judul: 'Tanya apa yang berubah',
        isi: `Paling sedikit dua hal. Kalau baru ketemu satu, cari lagi.` },
      { judul: 'Tentukan jenisnya',
        isi: `Aset, utang, ekuitas, pendapatan, atau beban.` },
      { judul: 'Tentukan arahnya',
        isi: `Bertambah atau berkurang.` },
      { judul: 'Pilih sisinya',
        isi: `Aset dan beban bertambah di debit; utang, ekuitas, dan pendapatan di kredit.` },
      { judul: 'Periksa jumlahnya',
        isi: `Debit sama dengan kredit, tanpa kecuali.` }
    ],
    cek: [
      'Setiap jurnal seimbang',
      'Uang pemilik terpisah dari uang usaha',
      'Pinjaman tidak dicatat sebagai pendapatan',
      'Setiap jurnal punya bukti'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sepuluh kejadian, persamaannya tidak pernah goyah',

  konsep: `
**Persamaannya**

Aset = Utang + Ekuitas. Ekuitas bertambah oleh setoran pemilik dan pendapatan, berkurang oleh beban dan prive. Jadi bentuk lengkapnya: Aset + Beban + Prive = Utang + Modal + Pendapatan.

Semua yang ada di sisi **kiri** bertambah di debit. Semua yang di sisi **kanan** bertambah di kredit. Tidak ada aturan lain yang perlu dihafal.

**Kenapa terasa terbalik dengan bank**

Saat menabung, bank menulis "kredit" di rekeningmu. Itu karena bank menulis dari **sudut pandangnya**: tabunganmu adalah utang bank kepadamu, dan utang bertambah di kredit. Di pembukuanmu sendiri, kejadian yang sama adalah debit kas.

**Tiga anggapan dasar**

- **Kesatuan usaha** — dompet pemilik bukan kas usaha
- **Kelangsungan usaha** — dianggap terus berjalan, jadi mesin tidak dinilai harga loak
- **Periode** — hidup usaha dipotong per bulan atau tahun supaya bisa dinilai

**Untuk programmer**

| Kolom | Catatan |
|---|---|
| nomor jurnal | satu nomor, beberapa baris |
| akun | menunjuk ke daftar akun |
| debit, kredit | bilangan bulat rupiah, bukan pecahan |

Pastikan jumlah debit sama dengan kredit **sebelum** disimpan, dalam satu transaksi basis data. Bilangan pecahan biner tidak bisa menyimpan 0,1 dengan tepat, jadi jangan dipakai untuk uang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for a, v in debit:
    saldo[a] += v
for a, v in kredit:
    saldo[a] -= v
assert A == U + E`,
      penjelasan: `
**Bagian 1**: membeli mesin seharga 6.000 dengan separuh utang membuat aset naik 3.000, bukan 6.000, karena kasnya berkurang 3.000. Saat pelanggan melunasi, **tidak ada angka yang berubah**: piutang menjadi kas. Yang jurnalnya tidak seimbang ditolak.

**Bagian 2**: tiga jenis bertambah di debit, tiga di kredit.

**Bagian 3**: laba bulan itu 2.000, tetapi kasnya 6.300. Selisihnya bukan kesalahan. Setoran pemilik bukan pendapatan, membeli mesin bukan beban, dan jasa yang belum dibayar sudah menjadi pendapatan.

**Bagian 4**: dari pasangan akunnya saja, kejadiannya bisa ditebak. Jurnal adalah bahasa.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Persamaan akuntansi: setiap kejadian dicatat
# di dua sisi, dan keduanya selalu sama.
# ============================================
SIFAT = {"kas": "aset", "piutang": "aset", "perlengkapan": "aset",
         "peralatan": "aset", "utang": "utang", "modal": "ekuitas",
         "prive": "prive", "pendapatan": "pendapatan",
         "beban gaji": "beban", "beban sewa": "beban"}
NORMAL = {"aset": "debit", "beban": "debit", "prive": "debit",
          "utang": "kredit", "ekuitas": "kredit", "pendapatan": "kredit"}
saldo = dict.fromkeys(SIFAT, 0)            # debit positif


def catat(ket, debit, kredit):
    """debit/kredit: [(akun, rupiah), ...]"""
    if sum(v for _, v in debit) != sum(v for _, v in kredit):
        return f"DITOLAK, tidak seimbang: {ket}"
    for a, v in debit:
        saldo[a] += v
    for a, v in kredit:
        saldo[a] -= v
    j = lambda *s: sum(x if NORMAL[SIFAT[a]] == "debit" else -x
                       for a, x in saldo.items() if SIFAT[a] in s)
    A, U = j("aset"), j("utang")
    E = j("ekuitas") + j("pendapatan") - j("beban") - j("prive")
    assert A == U + E
    return f"{ket:<34} {A:6} = {U:5} + {E:6}"


print("1) Warung cuci sepatu, bulan pertama (ribu rupiah)")
print(f"   {'':<34} {'aset':>6} = utang + ekuitas")
for t in [("pemilik menyetor modal", [("kas", 10000)], [("modal", 10000)]),
          ("beli mesin, separuh utang", [("peralatan", 6000)],
           [("kas", 3000), ("utang", 3000)]),
          ("beli sabun tunai", [("perlengkapan", 500)], [("kas", 500)]),
          ("jasa selesai, dibayar tunai", [("kas", 2500)],
           [("pendapatan", 2500)]),
          ("jasa selesai, belum dibayar", [("piutang", 1500)],
           [("pendapatan", 1500)]),
          ("pelanggan melunasi", [("kas", 1000)], [("piutang", 1000)]),
          ("bayar gaji", [("beban gaji", 1200)], [("kas", 1200)]),
          ("bayar sewa", [("beban sewa", 800)], [("kas", 800)]),
          ("cicil utang mesin", [("utang", 1000)], [("kas", 1000)]),
          ("pemilik mengambil uang", [("prive", 700)], [("kas", 700)])]:
    print("  ", catat(*t))
print("  ", catat("salah ketik", [("kas", 500)], [("pendapatan", 50)]))

print("\n2) Sisi mana yang menambah?")
for s in NORMAL:
    print(f"   {s:<11} bertambah di {NORMAL[s]}")

print("\n3) Untung dan uang di tangan bukan hal yang sama")
laba = -saldo["pendapatan"] - saldo["beban gaji"] - saldo["beban sewa"]
print(f"   laba bulan ini      : {laba}")
print(f"   perubahan kas       : {saldo['kas']}")
print(f"   yang bukan laba     : setoran +10000, mesin -4000, sabun -500,"
      f" prive -700, belum ditagih -500")
print("   dijumlah            :", laba + 10000 - 4000 - 500 - 700 - 500)

print("\n4) Menebak kejadian dari jurnalnya")
for d, k, arti in (("kas", "piutang", "pelanggan melunasi"),
                   ("beban gaji", "utang", "gaji belum dibayar"),
                   ("perlengkapan", "utang", "beli sabun, bayar nanti"),
                   ("utang", "kas", "melunasi utang")):
    print(f"   {d} (D) / {k} (K): {arti}")`
  },

  output: `1) Warung cuci sepatu, bulan pertama (ribu rupiah)
                                        aset = utang + ekuitas
   pemilik menyetor modal              10000 =     0 +  10000
   beli mesin, separuh utang           13000 =  3000 +  10000
   beli sabun tunai                    13000 =  3000 +  10000
   jasa selesai, dibayar tunai         15500 =  3000 +  12500
   jasa selesai, belum dibayar         17000 =  3000 +  14000
   pelanggan melunasi                  17000 =  3000 +  14000
   bayar gaji                          15800 =  3000 +  12800
   bayar sewa                          15000 =  3000 +  12000
   cicil utang mesin                   14000 =  2000 +  12000
   pemilik mengambil uang              13300 =  2000 +  11300
   DITOLAK, tidak seimbang: salah ketik

2) Sisi mana yang menambah?
   aset        bertambah di debit
   beban       bertambah di debit
   prive       bertambah di debit
   utang       bertambah di kredit
   ekuitas     bertambah di kredit
   pendapatan  bertambah di kredit

3) Untung dan uang di tangan bukan hal yang sama
   laba bulan ini      : 2000
   perubahan kas       : 6300
   yang bukan laba     : setoran +10000, mesin -4000, sabun -500, prive -700, belum ditagih -500
   dijumlah            : 6300

4) Menebak kejadian dari jurnalnya
   kas (D) / piutang (K): pelanggan melunasi
   beban gaji (D) / utang (K): gaji belum dibayar
   perlengkapan (D) / utang (K): beli sabun, bayar nanti
   utang (D) / kas (K): melunasi utang`,

  proyek: [
    {
      nama: 'Kalau laundry-ku punya jurnal (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku punya halaman berjudul "Laporan Keuangan". Isinya jumlah semua pembayaran, jadi sebenarnya itu laporan **uang masuk**, bukan laporan laba. Untuk catatan ini kucoba menulis jurnal untuk setiap kejadian di aplikasi:

| Kejadian | Debit | Kredit | Tercatat? |
|---|---|---|---|
| pembayaran tunai | kas | pendapatan | ya |
| cucian selesai, belum dibayar | piutang | pendapatan | tagihannya saja |
| poin dipakai | (potongan) | — | ya, sebagai diskon |
| membeli sabun | perlengkapan | kas | **tidak** |
| membayar gaji | beban gaji | kas | **tidak** |

Dari lima kejadian, dua tidak ada di aplikasi. Akibatnya jelas: aplikasi bisa menjawab "berapa uang yang masuk?", tetapi tidak bisa menjawab "berapa yang seharusnya ada di laci?" atau "apakah usahanya untung?".

Itu bukan cacat, karena lingkupnya memang pelayanan. Tetapi pemilik mudah mengira angka besar di layar adalah keuntungannya. Judul yang lebih jujur sudah membantu: "Laporan Pendapatan (belum dikurangi biaya)".`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap debit berarti bertambah.',
      kenapa: 'Untuk utang dan pendapatan, debit justru mengurangi.',
      benar: 'Lihat jenis akunnya dulu.'
    },
    {
      salah: 'Mencatat pinjaman sebagai pendapatan.',
      kenapa: 'Uangnya harus dikembalikan.',
      benar: 'Debit kas, kredit utang.'
    },
    {
      salah: 'Mencampur uang pribadi dan usaha.',
      kenapa: 'Laba usahanya tidak bisa diketahui.',
      benar: 'Pisahkan rekening, catat pengambilan sebagai prive.'
    },
    {
      salah: 'Menyimpan uang sebagai bilangan pecahan.',
      kenapa: 'Selisih satu rupiah muncul entah dari mana.',
      benar: 'Simpan sebagai bilangan bulat rupiah.'
    }
  ],

  analogi: `Bayangkan **air di bak dengan dua meteran**.

Satu meteran di pipa masuk dan keluar, satu lagi mengukur tinggi air. Keduanya mengukur hal berbeda, tetapi harus selalu cocok. Kalau tinggi air turun padahal meteran pipa diam, ada **kebocoran**. Dengan satu meteran saja, kamu tidak akan pernah tahu.`,

  latihan: [
    'Tulis jurnal untuk: membeli sabun Rp300 ribu secara utang, lalu melunasi separuhnya.',
    'Pemilik membayar listrik usaha dengan uang pribadinya. Akun apa yang berubah?',
    'Tambahkan akun "perlengkapan terpakai" ke program. Jenisnya apa?',
    'Catat pengeluaranmu seminggu dengan dua sisi. Akun apa saja yang kamu butuhkan?'
  ],
  kunci: [
    {
      petunjuk: 'Dua kejadian, jadi dua jurnal. Untuk setiap akun, tanyakan: bertambah atau berkurang, dan sisi mana yang menambahnya?',
      jawab: `| Kejadian | Debit | Kredit |
|---|---|---|
| membeli sabun, bayar nanti | perlengkapan 300 | utang 300 |
| melunasi separuh | utang 150 | kas 150 |`,
      bahasa: 'python',
      kode: `SIFAT = {"kas": 1, "perlengkapan": 1, "utang": -1, "modal": -1}; saldo = dict.fromkeys(SIFAT, 0)
def catat(ket, D, K):
    assert sum(D.values()) == sum(K.values())
    for a, v in D.items(): saldo[a] += v
    for a, v in K.items(): saldo[a] -= v
    print(f"{ket:<22} aset {saldo['kas'] + saldo['perlengkapan']:>5} = utang {-saldo['utang']:>4} + ekuitas {-saldo['modal']}")
catat("setoran awal", {"kas": 1000}, {"modal": 1000}); catat("beli sabun, utang", {"perlengkapan": 300}, {"utang": 300}); catat("lunasi separuh", {"utang": 150}, {"kas": 150})`,
      keluaran: `setoran awal           aset  1000 = utang    0 + ekuitas 1000
beli sabun, utang      aset  1300 = utang  300 + ekuitas 1000
lunasi separuh         aset  1150 = utang  150 + ekuitas 1000`,
      catatan: `**Tidak ada beban di sini.** Sabunnya belum dipakai, jadi ia masih aset. Membayar utang juga bukan beban: aset dan utang turun bersama, dan ekuitasnya tidak bergerak.

**Kesalahan yang sering:** mendebit "perlengkapan" lagi saat melunasi. Barangnya sudah dicatat waktu dibeli. Kalau dicatat dua kali, sabunmu menjadi 450.`
    },
    {
      petunjuk: 'Kas usaha tidak bergerak sama sekali. Lalu dari mana uangnya datang, menurut sudut pandang usaha?',
      jawab: `**Debit beban listrik, kredit modal.** Dua akun berubah, dan keduanya di sisi ekuitas:

- Beban naik, jadi ekuitas turun
- Modal naik, jadi ekuitas naik dengan jumlah yang sama

**Cara membayangkannya:** anggap terjadi dua langkah. Pemilik menyetor uang ke usaha, lalu usaha membayar listriknya. Kasnya masuk dan keluar dalam sekejap, jadi hilang dari jurnal.

**Kalau pemiliknya minta diganti nanti,** kreditnya bukan modal, melainkan **utang kepada pemilik**.

**Kenapa tidak dilewatkan saja?** Karena laba usahanya akan terlihat lebih besar daripada kenyataan. Suatu hari pemiliknya berhenti membayari, dan usahanya "tiba-tiba" rugi, padahal dari dulu memang begitu.`
    },
    {
      petunjuk: 'Sabun yang sudah dipakai tidak bisa dijual atau dipakai lagi. Jadi ia pindah dari aset ke mana?',
      jawab: '**Jenisnya beban.** Nama yang lazim: "beban perlengkapan". Jurnalnya: debit beban perlengkapan, kredit perlengkapan.',
      bahasa: 'python',
      kode: `SIFAT = {"kas": "aset", "perlengkapan": "aset", "modal": "ekuitas", "pendapatan": "pendapatan", "beban perlengkapan": "beban"}; saldo = dict.fromkeys(SIFAT, 0)
def catat(ket, d, k, v):
    saldo[d] += v; saldo[k] -= v; j = lambda s: sum(x for a, x in saldo.items() if SIFAT[a] == s); A, E = j("aset"), -j("ekuitas") - j("pendapatan") - j("beban"); assert A == E; print(f"{ket:<30} aset {A:>6} = ekuitas {E:>6} | laba {-j('pendapatan') - j('beban')}")
catat("setoran", "kas", "modal", 10000); catat("beli sabun tunai", "perlengkapan", "kas", 500); catat("jasa selesai", "kas", "pendapatan", 2500)
sisa = 180; catat(f"sabun dihitung, sisa {sisa}", "beban perlengkapan", "perlengkapan", saldo["perlengkapan"] - sisa)`,
      keluaran: `setoran                        aset  10000 = ekuitas  10000 | laba 0
beli sabun tunai               aset  10000 = ekuitas  10000 | laba 0
jasa selesai                   aset  12500 = ekuitas  12500 | laba 2500
sabun dihitung, sisa 180       aset  12180 = ekuitas  12180 | laba 2180`,
      catatan: `**Yang dihitung adalah sisanya, bukan pemakaiannya.** Tidak ada yang mencatat setiap tetes sabun. Di akhir bulan, lihat botolnya, lalu yang hilang dianggap terpakai.

**Akibatnya:** sabun yang tumpah atau dicuri juga ikut menjadi "terpakai". Kalau jumlahnya mengejutkan, cari tahu.`
    },
    {
      petunjuk: 'Kamu butuh jauh lebih sedikit akun daripada yang dibayangkan. Mulai dari tempat uangmu disimpan.',
      jawab: `**Akun yang biasanya cukup untuk mahasiswa:**

| Golongan | Akun |
|---|---|
| Aset | dompet, rekening, dompet digital, piutang teman |
| Utang | utang teman, cicilan |
| Pendapatan | kiriman orang tua, beasiswa, upah |
| Beban | makan, transportasi, kuliah, hiburan |

**Contoh seminggu (ribu rupiah):**

| Hari | Kejadian | Debit | Kredit |
|---|---|---|---|
| Senin | tarik tunai 200 | dompet 200 | rekening 200 |
| Senin | makan siang | makan 18 | dompet 18 |
| Rabu | menalangi teman | piutang teman 25 | dompet 25 |
| Kamis | isi dompet digital | dompet digital 50 | rekening 50 |
| Jumat | naik ojek | transportasi 12 | dompet digital 12 |
| Sabtu | teman membayar kembali | rekening 25 | piutang teman 25 |

**Yang langsung terlihat:** tarik tunai, isi dompet digital, dan menalangi teman **bukan pengeluaran**. Aplikasi pencatat yang satu sisi sering menghitungnya sebagai pengeluaran, sehingga jumlahnya tampak lebih besar.

**Pemeriksaannya hanya satu:** di hari Minggu, hitung isi dompetmu. Kalau berbeda dari saldo akunnya, ada yang lupa dicatat.`
    }
  ]
});

TOPICS.push({
  id: 'akun-siklus',
  judul: 'Jurnal, Buku Besar & Neraca Saldo',
  kategori: 'akun',
  tag: ['siklus akuntansi', 'jurnal umum', 'buku besar', 'neraca saldo', 'kesalahan pencatatan', 'jurnal koreksi', 'transposisi'],
  ringkas: 'Dari jurnal ke buku besar ke neraca saldo, lengkap dengan kesalahan mana yang akan ketahuan sendiri dan mana yang lolos diam-diam.',

  fungsi: `**Menyusun ribuan kejadian menjadi saldo setiap akun, dan memeriksa bahwa tidak ada yang tercatat timpang.**

Terpakai di:

- **Tutup buku bulanan** — langkah pertama sebelum menyusun laporan
- **Mencari selisih** — petunjuk dari angka selisihnya sendiri
- **Rancangan basis data** — jurnal hanya ditambah, tidak diubah
- **Audit** — menelusuri dari laporan ke bukti`,

  feynman: {
    inti: `Buku harian menulis kejadian **menurut waktu**: hari ini beli buku, bayar kos, terima kiriman. Enak ditulis, sulit dijawab: "bulan ini jajan berapa?"

Untuk menjawabnya, kamu menyalin setiap baris ke amplop: amplop jajan, amplop kos, amplop kas. Itulah **buku besar**. Isinya sama, susunannya menurut jenis.

Lalu kamu menjumlah semua amplop. Kalau sisi kiri dan kanan tidak sama, ada salah salin. Tetapi hati-hati: kalau keduanya **sama**, belum tentu semuanya benar. Bon yang tidak pernah kamu tulis tidak akan membuat apa pun timpang.`,
    istilah: [
      { awam: 'catatan menurut tanggal', teknis: 'jurnal' },
      { awam: 'catatan menurut akun', teknis: 'buku besar' },
      { awam: 'memindahkan dari jurnal ke buku besar', teknis: 'posting' },
      { awam: 'daftar saldo semua akun', teknis: 'neraca saldo (trial balance)' },
      { awam: 'dua angka yang tertukar tempat', teknis: 'kesalahan transposisi' }
    ],
    uji: [
      'Kesalahan apa yang tidak mengubah keseimbangan neraca saldo?',
      'Kenapa selisih yang habis dibagi 9 memberi petunjuk?',
      'Kenapa jurnal yang salah tidak dihapus saja?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat buku besar dan neraca saldo, mencari selisih, dan membetulkan kesalahan tanpa menghilangkan jejak.',
    alat: ['Lembar kerja atau Python', 'Bukti transaksi'],
    langkah: [
      { judul: 'Catat di jurnal',
        isi: `Tanggal, akun, jumlah, dan nomor buktinya.` },
      { judul: 'Pindahkan ke buku besar',
        isi: `Setiap baris jurnal menjadi dua baris buku besar.` },
      { judul: 'Hitung saldonya',
        isi: `Satu angka per akun.` },
      { judul: 'Susun neraca saldo',
        isi: `Debit di kiri, kredit di kanan, lalu bandingkan.` },
      { judul: 'Cocokkan dengan dunia luar',
        isi: `Hitung uang di laci, baca rekening koran.` }
    ],
    cek: [
      'Setiap jurnal menyebut buktinya',
      'Neraca saldo seimbang',
      'Saldo kas dicocokkan dengan uang sungguhan',
      'Koreksi berupa jurnal baru'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam kesalahan, hanya dua yang ketahuan',

  konsep: `
**Siklus satu periode**

Bukti, jurnal, buku besar, neraca saldo, penyesuaian, laporan, lalu **penutupan**: pendapatan dan beban dikembalikan ke nol dan selisihnya masuk ke ekuitas. Aset, utang, dan modal tidak ditutup; saldonya berlanjut.

**Yang ketahuan dan yang tidak**

| Kesalahan | Neraca saldo |
|---|---|
| satu sisi salah angka | timpang |
| hanya satu sisi yang dipindahkan | timpang |
| transaksi tidak dicatat | seimbang |
| dicatat dua kali | seimbang |
| akunnya keliru | seimbang |
| debit dan kredit terbalik | seimbang |

**Membaca selisih**

- **Habis dibagi 9** — mungkin dua angka tertukar, atau salah geser nol
- **Sama dengan satu transaksi** — satu sisi belum dipindahkan
- **Dua kali satu transaksi** — dimasukkan ke sisi yang salah

**Kenapa 9?** Menukar puluhan dan satuan mengubah 10a + b menjadi 10b + a. Selisihnya 9(a − b).

**Koreksi**

Dua cara yang sah: jurnal pembalik lalu jurnal yang benar, atau satu jurnal yang memindahkan selisihnya. Keduanya meninggalkan jejak. Sama seperti riwayat di git, kesalahannya boleh terlihat.

**Rekonsiliasi bank**

Saldo menurut buku dan menurut bank jarang sama persis: cek belum dicairkan, biaya administrasi, transfer yang belum dicatat. Menjelaskan **setiap** selisihnya adalah pemeriksaan yang paling ampuh untuk usaha kecil.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`S = {a: sum(v for _, v in L) for a, L in buku(J).items()}
debit = sum(v for v in S.values() if v > 0)
kredit = -sum(v for v in S.values() if v < 0)`,
      penjelasan: `
**Bagian 1**: akun kas mengumpulkan lima kejadian dari tanggal yang berbeda, dengan saldo berjalan 11.400.

**Bagian 2**: neraca saldo seimbang di 20.040.

**Bagian 3**: hanya dua dari enam kesalahan yang ketahuan. Yang pertama (1.540 ditulis 1.450) berselisih 90, yang kedua (1.200 menjadi 120) berselisih 1.080. Keduanya habis dibagi 9. Empat kesalahan lain **lolos sama sekali**, termasuk transaksi yang tidak pernah dicatat.

**Bagian 4**: semua pertukaran dua angka bertetangga pada bilangan 1.000 sampai 9.999 dicoba, dan selisihnya selalu habis dibagi 9. Kebalikannya tidak berlaku: selisih yang habis dibagi 9 bisa saja karena sebab lain.

**Bagian 5**: dua jurnal tambahan membuat saldonya benar, dan kesalahan lamanya tetap terbaca.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Jurnal, buku besar, neraca saldo: kesalahan
# mana yang ketahuan dan mana yang lolos?
# ============================================
J = [("01", "kas", "modal", 10000), ("02", "peralatan", "utang", 6000),
     ("05", "kas", "pendapatan", 2500), ("09", "piutang", "pendapatan", 1540),
     ("12", "beban gaji", "kas", 1200), ("20", "kas", "piutang", 900),
     ("28", "beban sewa", "kas", 800)]


def buku(J):
    """J: (tanggal, debit, kredit, rupiah debit[, rupiah kredit])"""
    B = {}
    for t, d, k, v, *w in J:
        B.setdefault(d, []).append((t, v))
        B.setdefault(k, []).append((t, -(w[0] if w else v)))
    return B


def neraca(J):
    S = {a: sum(v for _, v in L) for a, L in buku(J).items()}
    return S, sum(v for v in S.values() if v > 0), \
        -sum(v for v in S.values() if v < 0)


print("1) Buku besar akun kas")
s = 0
for t, v in buku(J)["kas"]:
    s += v
    print(f"   tgl {t}  {'debit ' if v > 0 else 'kredit'} {abs(v):6}"
          f"   saldo {s:6}")

print("\n2) Neraca saldo")
S, D, K = neraca(J)
for a, v in S.items():
    print(f"   {a:<11}{v if v > 0 else '':>8}{-v if v < 0 else '':>8}")
print(f"   {'jumlah':<11}{D:>8}{K:>8}")

print("\n3) Enam kesalahan")
salah = {
    "satu sisi salah angka": J[:3] + [("09", "piutang", "pendapatan",
                                       1450, 1540)] + J[4:],
    "satu sisi salah geser": J[:4] + [("12", "beban gaji", "kas",
                                       120, 1200)] + J[5:],
    "transaksi terlewat": J[:3] + J[4:],
    "dicatat dua kali": J + [J[2]],
    "akun keliru": J[:4] + [("12", "peralatan", "kas", 1200)] + J[5:],
    "debit-kredit terbalik": J[:5] + [("20", "piutang", "kas", 900)] + J[6:]}
for n, X in salah.items():
    _, d, k = neraca(X)
    b = abs(d - k)
    print(f"   {n:<22}: {'KETAHUAN, beda ' + str(b) if b else 'lolos'}"
          + (f" (habis dibagi 9: {b % 9 == 0})" if b else ""))

print("\n4) Kenapa habis dibagi 9?")
beda = {abs(n - int(str(n)[:i] + str(n)[i + 1] + str(n)[i] + str(n)[i + 2:]))
        % 9 for n in range(1000, 10000) for i in range(3)}
print("   semua pertukaran dua angka bertetangga, sisa bagi 9:", beda)

print("\n5) Membetulkan tanpa menghapus")
X = salah["akun keliru"]
X = X + [("30", "kas", "peralatan", 1200), ("30", "beban gaji", "kas", 1200)]
S2 = neraca(X)[0]
print("   saldo akhir sama dengan yang benar:", S2 == S)
print("   catatan yang tersimpan:", len(X), "baris, kesalahannya terlihat")`
  },

  output: `1) Buku besar akun kas
   tgl 01  debit   10000   saldo  10000
   tgl 05  debit    2500   saldo  12500
   tgl 12  kredit   1200   saldo  11300
   tgl 20  debit     900   saldo  12200
   tgl 28  kredit    800   saldo  11400

2) Neraca saldo
   kas           11400        
   modal                 10000
   peralatan      6000        
   utang                  6000
   pendapatan             4040
   piutang         640        
   beban gaji     1200        
   beban sewa      800        
   jumlah        20040   20040

3) Enam kesalahan
   satu sisi salah angka : KETAHUAN, beda 90 (habis dibagi 9: True)
   satu sisi salah geser : KETAHUAN, beda 1080 (habis dibagi 9: True)
   transaksi terlewat    : lolos
   dicatat dua kali      : lolos
   akun keliru           : lolos
   debit-kredit terbalik : lolos

4) Kenapa habis dibagi 9?
   semua pertukaran dua angka bertetangga, sisa bagi 9: {0}

5) Membetulkan tanpa menghapus
   saldo akhir sama dengan yang benar: True
   catatan yang tersimpan: 9 baris, kesalahannya terlihat`,

  proyek: [
    {
      nama: 'Menghapus pelanggan, menghapus pendapatan (proyek Manajemen Proyek Informatika)',
      isi: `Aturan "jurnal tidak dihapus" terdengar kuno sampai kutemukan akibatnya di aplikasi laundry kelompokku. Tabelnya dirantai supaya rapi: kalau pelanggan dihapus, pesanannya ikut terhapus, lalu tagihannya, lalu **pembayarannya**. Laporan pendapatan menjumlahkan tabel pembayaran itu.

Untuk catatan ini kubuat tiruannya dengan rantai yang sama, lima pembayaran dari tiga pelanggan:

| | Pembayaran | Pendapatan |
|---|---|---|
| sebelum | 5 | Rp190.000 |
| satu pelanggan dihapus | 2 | **Rp85.000** |

Pendapatan bulan lalu berubah **hari ini**, dan tidak ada pesan apa pun. Kalau laporannya sudah dicetak, cetakannya dan layarnya tidak lagi sama, dan keduanya tampak meyakinkan.

Menariknya, kelompok kami sudah menulis perlindungan yang benar di tempat lain. Layanan yang pernah dipakai tidak bisa dihapus; aplikasinya menyarankan supaya dinonaktifkan saja. Pelanggan butuh aturan yang sama.

Kebiasaan yang kubawa dari sini: sebelum memasang "hapus berantai", telusuri rantainya sampai ujung. Kalau ujungnya **uang**, jangan dirantai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap neraca saldo seimbang berarti benar.',
      kenapa: 'Transaksi yang terlupa tidak membuatnya timpang.',
      benar: 'Cocokkan juga dengan uang dan bukti.'
    },
    {
      salah: 'Menghapus atau menimpa jurnal yang salah.',
      kenapa: 'Laporan lama tidak bisa dijelaskan lagi.',
      benar: 'Buat jurnal koreksi.'
    },
    {
      salah: 'Mencari selisih dengan memeriksa semuanya dari awal.',
      kenapa: 'Memakan waktu berjam-jam.',
      benar: 'Baca dulu petunjuk dari selisihnya.'
    },
    {
      salah: 'Menunda pencatatan sampai akhir bulan.',
      kenapa: 'Bukti hilang dan ingatan kabur.',
      benar: 'Catat di hari yang sama.'
    }
  ],

  analogi: `Bayangkan **jahitan dengan benang ganda**.

Setiap tusukan melewati kedua sisi kain. Kalau satu benang putus, kainnya mengerut dan langsung kelihatan. Itulah pencatatan berpasangan. Tetapi kalau penjahit **lupa menjahit satu saku**, tidak ada yang mengerut sama sekali. Untuk menemukan yang itu, kamu harus memegang bajunya dan mencocokkannya dengan pesanan.`,

  latihan: [
    'Neraca saldo berselisih 270. Kesalahan apa saja yang mungkin?',
    'Tulis jurnal koreksi untuk pembelian peralatan yang keliru dicatat sebagai beban.',
    'Tambahkan pemeriksa transaksi ganda: akun, jumlah, dan tanggal yang sama.',
    'Cocokkan catatan pengeluaranmu dengan mutasi rekening sebulan. Selisihnya karena apa?'
  ],
  kunci: [
    {
      petunjuk: 'Uji tiga dugaan: apakah 270 habis dibagi 9, apakah ada transaksi 270, dan apakah ada transaksi 135?',
      bahasa: 'python',
      kode: `J = [("piutang", 1520), ("sewa", 300), ("sabun", 270), ("bensin", 135), ("gaji", 1200), ("listrik", 640)]; B = 270
print("habis dibagi 9:", B % 9 == 0)
for n, v in J:
    s = str(v); tukar = {int(s[:i] + s[i + 1] + s[i] + s[i + 2:]) for i in range(len(s) - 1)}
    if any(abs(v - t) == B for t in tukar): print(f"{n} {v}: dua angka tertukar menjadi {[t for t in tukar if abs(v - t) == B][0]}")
    if v - v // 10 == B: print(f"{n} {v}: salah geser nol menjadi {v // 10}")
    if v == B: print(f"{n} {v}: satu sisi belum dipindahkan")
    if 2 * v == B: print(f"{n} {v}: dimasukkan ke sisi yang salah")`,
      keluaran: `habis dibagi 9: True
piutang 1520: dua angka tertukar menjadi 1250
sewa 300: dua angka tertukar menjadi 30
sewa 300: salah geser nol menjadi 30
sabun 270: satu sisi belum dipindahkan
bensin 135: dimasukkan ke sisi yang salah`,
      catatan: `**Empat dugaan yang patut diperiksa lebih dulu:**

- **270 = 90 × 3:** angka ratusan dan puluhan tertukar, dan bedanya 3. Misalnya 1.520 menjadi 1.250
- **300 menjadi 30:** nolnya tergeser
- **270:** satu transaksi hanya dipindahkan satu sisinya
- **135:** satu transaksi masuk ke sisi yang salah, sehingga selisihnya dua kali lipat

**Ini hanya petunjuk.** Dua kesalahan yang terjadi bersamaan juga bisa menghasilkan 270.

**Untuk program,** tidak ada satu pun dari ini yang seharusnya terjadi. Jurnal yang timpang ditolak sebelum disimpan. Cara berburu ini berguna saat memeriksa data yang disalin dari luar.`
    },
    {
      petunjuk: 'Batalkan bagian yang salah saja. Kasnya sudah benar.',
      jawab: `Contoh: membeli rak Rp1.200 ribu, keliru didebit ke "beban perlengkapan".

| | Debit | Kredit |
|---|---|---|
| yang tercatat | beban perlengkapan 1.200 | kas 1.200 |
| **koreksi** | **peralatan 1.200** | **beban perlengkapan 1.200** |
| hasil akhirnya | peralatan 1.200 | kas 1.200 |

**Kas tidak disentuh,** karena uangnya memang keluar sebesar itu.

**Akibat kalau tidak dikoreksi:** laba bulan ini terlalu kecil 1.200, dan aset juga terlalu kecil 1.200. Bulan-bulan berikutnya labanya terlalu besar, karena penyusutannya tidak pernah dicatat.

**Jangan lupa penyusutannya.** Kalau raknya sudah dipakai tiga bulan saat ketahuan, tiga bulan penyusutannya juga harus dicatat.

**Tulis alasannya di keterangan jurnal:** "koreksi jurnal no. 41, rak dicatat sebagai beban". Orang yang memeriksanya tahun depan tidak perlu menebak.`
    },
    {
      petunjuk: 'Yang sama persis hanya calon, bukan pasti ganda. Tandai, jangan langsung dihapus.',
      bahasa: 'python',
      kode: `from collections import defaultdict
J = [(1, "05", "kas", "pendapatan", 250, "nota 11"), (2, "05", "kas", "pendapatan", 250, "nota 12"), (3, "09", "sewa", "kas", 800, "kwitansi 3"), (4, "09", "sewa", "kas", 800, "kwitansi 3"), (5, "09", "sewa", "kas", 800, ""), (6, "10", "gaji", "kas", 1200, "slip 1")]
K = defaultdict(list); [K[j[1:5]].append(j) for j in J]
for (t, d, k, v), L in K.items():
    if len(L) < 2: continue
    bukti = [j[5] for j in L]; print(f"tgl {t} {d}/{k} {v}: jurnal {[j[0] for j in L]}")
    for i, j in enumerate(L):
        s = "bukti sama -> hampir pasti ganda" if j[5] and bukti[:i].count(j[5]) else "tanpa bukti -> tanyakan" if not j[5] else "bukti tersendiri"
        print(f"   jurnal {j[0]} ({j[5] or '-'}): {s}")`,
      keluaran: `tgl 05 kas/pendapatan 250: jurnal [1, 2]
   jurnal 1 (nota 11): bukti tersendiri
   jurnal 2 (nota 12): bukti tersendiri
tgl 09 sewa/kas 800: jurnal [3, 4, 5]
   jurnal 3 (kwitansi 3): bukti tersendiri
   jurnal 4 (kwitansi 3): bukti sama -> hampir pasti ganda
   jurnal 5 (-): tanpa bukti -> tanyakan`,
      catatan: `**Dua penjualan 250 di hari yang sama itu wajar.** Karena itu nomor buktinya yang menentukan, bukan jumlahnya.

**Pencegahannya lebih baik daripada pencariannya:** buat nomor bukti \`UNIQUE\` di basis data. Jurnal 4 tidak akan pernah masuk.

**Kalau memang ganda,** balikkan dengan jurnal baru. Jangan hapus barisnya.`
    },
    {
      petunjuk: 'Beri tanda pada setiap pasangan yang cocok. Yang tersisa di kedua sisi adalah jawabannya.',
      jawab: `**Hasil yang biasanya muncul:**

| Selisih | Ada di | Penyebab |
|---|---|---|
| Rp6.500 | bank | biaya administrasi; tidak pernah diberi tahu |
| Rp2.500 | bank | biaya transfer antarbank |
| Rp35.000 | catatan | dibayar tunai, bukan dari rekening |
| Rp48.000 | bank | langganan aplikasi yang kamu lupa |
| tanggal beda sehari | keduanya | belanja malam, tercatat besoknya |

**Langkahnya:**

1. Urutkan keduanya menurut jumlah, bukan tanggal
2. Coret yang jumlahnya sama dan tanggalnya berdekatan
3. Lihat sisanya

**Temuan yang paling berharga biasanya langganan yang terlupa.** Banyak orang baru tahu ia membayar sesuatu setiap bulan setelah melakukan ini.

**Jadikan akun sendiri untuk "tidak diketahui".** Kalau sebulan jumlahnya Rp20.000, biarkan. Kalau Rp300.000, ada kebiasaan yang belum kamu lihat.`
    }
  ]
});

TOPICS.push({
  id: 'akun-penyesuaian',
  judul: 'Akrual, Penyusutan & Jurnal Penyesuaian',
  kategori: 'akun',
  tag: ['akrual', 'penyusutan', 'jurnal penyesuaian', 'beban dibayar di muka', 'cadangan piutang', 'PSAK 216', 'basis kas'],
  ringkas: 'Menaruh pendapatan dan beban di periode yang benar, meskipun uangnya datang lebih awal, lebih lambat, atau sekaligus untuk lima tahun.',

  fungsi: `**Membuat laba setiap bulan mencerminkan pekerjaan bulan itu, bukan kebetulan kapan uangnya berpindah.**

Terpakai di:

- **Langganan tahunan** — uang masuk Januari, jasanya dua belas bulan
- **Mesin dan komputer** — dibeli sekali, dipakai bertahun-tahun
- **Gaji akhir bulan** — bekerja Januari, dibayar Februari
- **Piutang** — tidak semuanya akan tertagih`,

  feynman: {
    inti: `Kamu membayar kos setahun sekaligus di bulan Januari, Rp6 juta. Apakah pengeluaranmu Januari Rp6 juta dan bulan lainnya nol?

Dari sisi dompet, iya. Dari sisi hidup, tidak. Setiap bulan kamu **memakai** kos senilai Rp500 ribu.

Dua-duanya benar dan menjawab pertanyaan berbeda. "Apakah uangku cukup?" dijawab oleh dompet. "Sebenarnya berapa biaya hidupku sebulan?" dijawab oleh pemakaian. Akuntansi memakai yang kedua untuk laba, dan membuat laporan terpisah untuk yang pertama.`,
    istilah: [
      { awam: 'dicatat saat uang berpindah', teknis: 'basis kas' },
      { awam: 'dicatat saat terjadi atau dipakai', teknis: 'basis akrual' },
      { awam: 'harga mesin dibagi ke tahun-tahun pemakaiannya', teknis: 'penyusutan (depresiasi)' },
      { awam: 'harga beli dikurangi penyusutan sejauh ini', teknis: 'nilai buku' },
      { awam: 'perkiraan piutang yang tidak akan dibayar', teknis: 'cadangan kerugian piutang' }
    ],
    uji: [
      'Kenapa uang muka dari pelanggan adalah utang?',
      'Kenapa penyusutan tidak menyimpan uang untuk membeli mesin baru?',
      'Kenapa cara penyusutan yang berbeda berakhir di jumlah yang sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat empat jenis penyesuaian, menghitung penyusutan, dan menaksir piutang tak tertagih.',
    alat: ['Lembar kerja', 'Daftar aset dengan tanggal beli', 'Daftar umur piutang'],
    langkah: [
      { judul: 'Cari yang dibayar di muka',
        isi: `Sewa, asuransi, langganan. Berapa yang sudah terpakai?` },
      { judul: 'Cari yang belum dibayar',
        isi: `Gaji, listrik, bunga yang sudah berjalan.` },
      { judul: 'Cari uang muka yang diterima',
        isi: `Berapa jasanya yang sudah selesai?` },
      { judul: 'Susutkan aset',
        isi: `Harga, nilai sisa, umur, dan cara yang sesuai pola pakainya.` },
      { judul: 'Taksir piutang',
        isi: `Kelompokkan menurut umur; makin tua, makin kecil harapannya.` }
    ],
    cek: [
      'Pendapatan dicatat saat jasanya selesai',
      'Beban berada di periode yang sama dengan hasilnya',
      'Umur dan nilai sisa ditinjau setiap tahun',
      'Tidak ada jurnal penyesuaian yang menyentuh kas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kas 5.400 lalu minus 1.000, padahal labanya sama setiap bulan',

  konsep: `
**Empat jenis penyesuaian**

| | Uang lebih dulu | Uang belakangan |
|---|---|---|
| **pendapatan** | diterima di muka (utang) | belum ditagih (piutang) |
| **beban** | dibayar di muka (aset) | belum dibayar (utang) |

Setiap jurnal penyesuaian menyentuh satu akun neraca dan satu akun laba rugi. **Kas tidak pernah ikut**, karena uangnya sudah atau belum berpindah.

**Penyusutan**

- **Garis lurus** — sama rata setiap tahun; gedung, mebel
- **Saldo menurun** — besar di awal; komputer, kendaraan
- **Menurut pemakaian** — per jam mesin atau per kilometer

Penyusutan adalah **pembagian biaya**, bukan penurunan harga pasar dan bukan tabungan. Tanah tidak disusutkan karena umurnya tidak habis. Aturannya di PSAK 216 (dulu PSAK 16).

**Perubahan taksiran**

Kalau setelah tiga tahun mesin ternyata tahan lebih lama, sisa nilainya dibagi ke umur baru, **ke depan saja**. Tahun-tahun yang lalu tidak dihitung ulang.

**Piutang**

Menunggu sampai orang benar-benar tidak membayar berarti kerugiannya muncul di tahun yang salah. Karena itu ditaksir lebih awal, dengan pengalaman masa lalu dan perkiraan keadaan ke depan.

**Kapan basis kas cukup?** Usaha yang sangat kecil dan serba tunai bisa memakainya untuk sehari-hari. Standar untuk UMKM di Indonesia (SAK EMKM) tetap memakai akrual, hanya jauh lebih sederhana.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`lurus = [(C - R) / N] * N
for t in range(N):
    d = min(nilai * 2 / N, nilai - R)    # jangan lewati nilai sisa
    turun.append(d)
    nilai -= d`,
      penjelasan: `
**Bagian 1**: menurut kas, usahanya untung 5.400 di Januari lalu rugi tiga bulan berturut-turut. Menurut akrual, labanya 800 setiap bulan selama kursus berjalan. Jumlahnya sama-sama 2.400.

**Bagian 2**: keempat penyesuaian tidak satu pun menyentuh kas.

**Bagian 3**: tiga cara penyusutan membagi 10.000 yang sama dengan pola berbeda. Pada saldo menurun ganda, tahun keempat hanya 592 karena nilai bukunya tidak boleh turun di bawah nilai sisa.

**Bagian 4**: mesin dijual seharga 6.000 setelah tiga tahun. Menurut garis lurus tidak ada laba; menurut saldo menurun ada laba 3.408. Tetapi beban bersihnya selama tiga tahun sama-sama **6.000**. Laba penjualan aset sering hanya berarti penyusutannya dulu terlalu cepat.

**Bagian 5**: dari piutang 60.000, yang diperkirakan tidak tertagih 2.780. Karena cadangan lama sudah 1.500, beban tahun ini hanya 1.280.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Jurnal penyesuaian: menaruh pendapatan dan
# beban di bulan yang benar.
# ============================================
print("1) Kas atau akrual? Kursus tiga bulan dibayar di muka (ribu)")
MASUK = {1: 9000}                          # dibayar Januari, Jan-Maret
SEWA = {1: 3600}                           # sewa 3 bulan dibayar Januari
GAJI = {2: 1000, 3: 1000, 4: 1000}         # gaji dibayar bulan berikutnya
print("   bulan   kas   akrual")
for m in (1, 2, 3, 4):
    kas = MASUK.get(m, 0) - SEWA.get(m, 0) - GAJI.get(m, 0)
    akr = (9000 / 3 - 3600 / 3 - 1000) if m <= 3 else 0
    print(f"   {m:5} {kas:6} {akr:7.0f}")

print("\n2) Empat jenis penyesuaian")
for a in (("uang diterima, jasa belum selesai", "pendapatan diterima di muka",
           "pendapatan", 3000), ("jasa selesai, belum ditagih", "piutang",
                                 "pendapatan", 800),
          ("dibayar di muka, sudah terpakai", "beban sewa",
           "sewa dibayar di muka", 1200),
          ("sudah terpakai, belum dibayar", "beban gaji", "utang gaji",
           1000)):
    print(f"   {a[0]:<34} D {a[1]} / K {a[2]} {a[3]}")

print("\n3) Penyusutan mesin 12.000, sisa 2.000, umur 5 tahun")
C, R, N = 12000, 2000, 5
lurus = [(C - R) / N] * N
nilai, turun = C, []
for t in range(N):
    d = min(nilai * 2 / N, nilai - R)
    turun.append(d)
    nilai -= d
angka = [(C - R) * (N - t) / (N * (N + 1) / 2) for t in range(N)]
for n, L in (("garis lurus", lurus), ("saldo menurun ganda", turun),
             ("jumlah angka tahun", angka)):
    print(f"   {n:<20}", *(f"{v:6.0f}" for v in L), f" total {sum(L):.0f}")

print("\n4) Dijual setelah 3 tahun seharga 6.000")
for n, L in (("garis lurus", lurus), ("saldo menurun ganda", turun)):
    b = C - sum(L[:3])
    print(f"   {n:<20}: nilai buku {b:5.0f}, laba jual {6000 - b:+5.0f},"
          f" beban bersih 3 tahun {sum(L[:3]) - (6000 - b):.0f}")

print("\n5) Piutang yang mungkin tidak tertagih")
UMUR = [("belum jatuh tempo", 40000, .01), ("1-30 hari", 12000, .04),
        ("31-90 hari", 6000, .15), ("> 90 hari", 2000, .50)]
c = 0
for n, v, p in UMUR:
    c += v * p
    print(f"   {n:<18} {v:6} x {p:3.0%} = {v * p:5.0f}")
print(f"   piutang 60000, cadangan {c:.0f}, disajikan {60000 - c:.0f}")
print(f"   cadangan lama 1.500 -> beban tahun ini {c - 1500:.0f}")`
  },

  output: `1) Kas atau akrual? Kursus tiga bulan dibayar di muka (ribu)
   bulan   kas   akrual
       1   5400     800
       2  -1000     800
       3  -1000     800
       4  -1000       0

2) Empat jenis penyesuaian
   uang diterima, jasa belum selesai  D pendapatan diterima di muka / K pendapatan 3000
   jasa selesai, belum ditagih        D piutang / K pendapatan 800
   dibayar di muka, sudah terpakai    D beban sewa / K sewa dibayar di muka 1200
   sudah terpakai, belum dibayar      D beban gaji / K utang gaji 1000

3) Penyusutan mesin 12.000, sisa 2.000, umur 5 tahun
   garis lurus            2000   2000   2000   2000   2000  total 10000
   saldo menurun ganda    4800   2880   1728    592      0  total 10000
   jumlah angka tahun     3333   2667   2000   1333    667  total 10000

4) Dijual setelah 3 tahun seharga 6.000
   garis lurus         : nilai buku  6000, laba jual    +0, beban bersih 3 tahun 6000
   saldo menurun ganda : nilai buku  2592, laba jual +3408, beban bersih 3 tahun 6000

5) Piutang yang mungkin tidak tertagih
   belum jatuh tempo   40000 x  1% =   400
   1-30 hari           12000 x  4% =   480
   31-90 hari           6000 x 15% =   900
   > 90 hari            2000 x 50% =  1000
   piutang 60000, cadangan 2780, disajikan 57220
   cadangan lama 1.500 -> beban tahun ini 1280`,

  proyek: [
    {
      nama: 'Laptop di proposal bisnis: beban sekarang atau empat tahun? (proposal bisnis E-Commerce)',
      isi: `Proposal agensi pemasaran digital di mata kuliah E-Commerce punya modal awal Rp30 juta: peralatan 20, perangkat lunak dan situs 5, promosi 3, dan operasional bulan pertama 2. Di sana semuanya kami perlakukan sama, sebagai uang keluar. Untuk menghitung kapan modal kembali, itu benar.

Untuk menghitung **laba** tahun pertama, perlakuannya berbeda. Laptop masih dipakai di tahun keempat. Untuk catatan ini kuhitung ulang dengan omzet yang sudah kukoreksi (sekitar Rp130 juta), biaya operasional Rp6 juta per bulan, dan peralatan yang disusutkan empat tahun tanpa nilai sisa:

| | Dibebankan sekaligus | Disusutkan 4 tahun |
|---|---|---|
| omzet | 130 | 130 |
| operasional setahun | 72 | 72 |
| peralatan | 20 | **5** |
| perangkat lunak dan promosi | 8 | 8 |
| laba tahun pertama (juta) | **30** | **45** |

Selisih 15 juta itu bukan uang tambahan. Tahun kedua sampai keempat masing-masing akan menanggung 5 juta.

Yang lebih penting dari kedua angka itu: **gaji tim tidak ada** di proposalnya. Kalau empat orang dibayar Rp1 juta saja sebulan, laba tahun pertama berubah menjadi rugi 3 juta. Beban yang paling sering terlupa bukan penyusutan, melainkan tenaga sendiri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencatat uang muka sebagai pendapatan.',
      kenapa: 'Jasanya belum diberikan.',
      benar: 'Catat sebagai utang, pindahkan saat selesai.'
    },
    {
      salah: 'Menganggap penyusutan sebagai tabungan.',
      kenapa: 'Tidak ada uang yang disisihkan.',
      benar: 'Sisihkan uangnya sendiri kalau mau mengganti mesin.'
    },
    {
      salah: 'Membebankan mesin mahal di bulan pembelian.',
      kenapa: 'Bulan itu tampak rugi besar, sisanya tampak terlalu untung.',
      benar: 'Susutkan selama umur pakainya.'
    },
    {
      salah: 'Mengubah umur aset supaya labanya bagus.',
      kenapa: 'Labanya dipinjam dari tahun depan.',
      benar: 'Ubah hanya karena pola pakainya memang berubah.'
    }
  ],

  analogi: `Bayangkan **tiket kereta langganan sebulan**.

Kamu membayar di tanggal satu, tetapi perjalanannya terjadi setiap hari. Kalau kamu berhenti di tanggal lima belas, separuh uangmu belum menjadi perjalanan, dan perusahaan kereta masih **berutang perjalanan** kepadamu. Uang di tangannya, tetapi belum haknya. Akuntansi hanya menuliskan hal yang sebenarnya sudah kamu rasakan.`,

  latihan: [
    'Asuransi Rp2,4 juta dibayar 1 Oktober untuk setahun. Berapa bebannya sampai 31 Desember?',
    'Hitung penyusutan mesin menurut jam pakai: harga 12.000, sisa 2.000, umur 20.000 jam, tahun ini 3.500 jam.',
    'Setelah dua tahun garis lurus, umur mesin diperkirakan tinggal lima tahun lagi. Berapa penyusutan per tahunnya sekarang?',
    'Hitung biaya laptopmu per bulan selama umur pakainya.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung biaya per bulan, lalu kalikan dengan banyaknya bulan yang sudah lewat.',
      jawab: `- Per bulan: 2.400.000 / 12 = 200.000
- Oktober, November, Desember = 3 bulan
- **Beban sampai 31 Desember: Rp600.000**
- Sisanya Rp1.800.000 masih aset: "asuransi dibayar di muka"

| Tanggal | Debit | Kredit |
|---|---|---|
| 1 Oktober | asuransi dibayar di muka 2.400.000 | kas 2.400.000 |
| 31 Desember | beban asuransi 600.000 | asuransi dibayar di muka 600.000 |

**Kenapa sisanya disebut aset?** Karena kamu punya hak atas sembilan bulan perlindungan lagi. Kalau berhenti hari itu, sebagian uangnya mungkin bisa diminta kembali.

**Kalau sejak awal dicatat sebagai beban 2.400.000,** jurnal penyesuaiannya terbalik: debit asuransi dibayar di muka 1.800.000, kredit beban asuransi 1.800.000. Hasil akhirnya sama.`
    },
    {
      petunjuk: 'Hitung dulu biaya per jamnya: (harga − sisa) / jumlah jam.',
      jawab: `- Per jam: (12.000 − 2.000) / 20.000 = 0,5
- Tahun ini: 3.500 × 0,5 = **1.750**`,
      bahasa: 'python',
      kode: `harga, sisa, umur = 12000, 2000, 20000; per = (harga - sisa) / umur; nilai = harga; jam_total = 0
print("tahun   jam   menurut jam   garis lurus (5 tahun)   nilai buku")
for t, jam in enumerate((3500, 6000, 1000, 7000, 4000), 1):
    boleh = min(jam, umur - jam_total); d = boleh * per; jam_total += boleh; nilai -= d; print(f"{t:>5} {jam:>5} {d:>13.0f} {(harga - sisa) / 5:>23.0f} {nilai:>12.0f}" + ("   (dibatasi: umurnya habis)" if boleh < jam else ""))`,
      keluaran: `tahun   jam   menurut jam   garis lurus (5 tahun)   nilai buku
    1  3500          1750                    2000        10250
    2  6000          3000                    2000         7250
    3  1000           500                    2000         6750
    4  7000          3500                    2000         3250
    5  4000          1250                    2000         2000   (dibatasi: umurnya habis)`,
      catatan: `**Penyusutannya mengikuti kesibukan.** Tahun yang sepi bebannya kecil, sehingga labanya tidak dihukum oleh mesin yang menganggur.

**Batasnya di nilai sisa.** Tahun kelima jamnya 4.000, tetapi yang tersisa hanya 2.500. Setelah itu mesinnya masih boleh dipakai, hanya tidak disusutkan lagi.

**Kapan tidak cocok?** Kalau barangnya usang karena waktu, bukan karena dipakai. Komputer yang jarang dinyalakan pun tetap ketinggalan zaman.`
    },
    {
      petunjuk: 'Hitung nilai bukunya setelah dua tahun. Itulah yang dibagi ke umur yang baru.',
      jawab: `Memakai mesin di halaman ini: harga 12.000, sisa 2.000, umur 5 tahun.

- Dua tahun pertama: 2 × 2.000 = 4.000
- Nilai buku: 12.000 − 4.000 = 8.000
- Yang masih harus dibagi: 8.000 − 2.000 = 6.000
- Umur yang tersisa: 5 tahun
- **Per tahun sekarang: 6.000 / 5 = 1.200**

**Umur seluruhnya menjadi 7 tahun,** dua yang sudah lewat ditambah lima.

**Kesalahan yang paling sering:** menghitung (12.000 − 2.000) / 7 = 1.429, lalu mengubah dua tahun yang lalu. Itu tidak boleh. Waktu itu taksiran lima tahun adalah pengetahuan terbaik yang ada, jadi laporannya tidak salah.

**Bedakan dengan kesalahan:** kalau dulu ternyata **salah ketik** harganya, itu kesalahan, dan laporan yang lalu memang harus dibetulkan.`
    },
    {
      petunjuk: '(Harga beli − perkiraan harga jual) / bulan pemakaian. Lalu tambahkan perbaikan yang diperkirakan.',
      bahasa: 'python',
      kode: `def per_bulan(harga, jual, bulan, rawat=0): return (harga - jual) / bulan + rawat / bulan
for ket, h, j, b, r in (("baru, dipakai 4 tahun", 9_000_000, 2_500_000, 48, 500_000), ("baru, dipakai 6 tahun", 9_000_000, 1_200_000, 72, 1_800_000), ("bekas, dipakai 3 tahun", 4_500_000, 1_800_000, 36, 1_000_000), ("bekas, rusak setelah setahun", 4_500_000, 500_000, 12, 700_000)):
    print(f"{ket:<30} Rp{per_bulan(h, j, b, r):>9,.0f} per bulan, Rp{per_bulan(h, j, b, r) / 30:>7,.0f} per hari")`,
      keluaran: `baru, dipakai 4 tahun          Rp  145,833 per bulan, Rp  4,861 per hari
baru, dipakai 6 tahun          Rp  133,333 per bulan, Rp  4,444 per hari
bekas, dipakai 3 tahun         Rp  102,778 per bulan, Rp  3,426 per hari
bekas, rusak setelah setahun   Rp  391,667 per bulan, Rp 13,056 per hari`,
      catatan: `**Yang murah dibeli belum tentu murah dipakai.** Laptop bekas yang bertahan tiga tahun paling hemat, tetapi yang rusak setelah setahun menjadi yang paling mahal.

**Memperpanjang umurnya adalah penghematan terbesar.** Bandingkan baris pertama dan kedua: dua tahun tambahan menurunkan biaya bulanannya, walaupun butuh perbaikan lebih banyak.

**Angka ini berguna untuk memutuskan** apakah perbaikan Rp800 ribu layak. Kalau perbaikan itu menambah umurnya setahun, biayanya sekitar Rp67 ribu sebulan. Itu lebih murah daripada laptop baru.`
    }
  ]
});

TOPICS.push({
  id: 'akun-laporan',
  judul: 'Laba Rugi, Neraca & Arus Kas',
  kategori: 'akun',
  tag: ['laporan keuangan', 'neraca', 'laba rugi', 'arus kas', 'rasio keuangan', 'ROE', 'PSAK 201'],
  ringkas: 'Tiga laporan yang saling mengunci: laba masuk ke neraca, dan arus kas menjelaskan kenapa laba 12.500 berakhir dengan kas berkurang 4.000.',

  fungsi: `**Menjawab tiga pertanyaan berbeda tentang satu usaha: untungkah, kaya apa, dan ke mana uangnya pergi.**

Terpakai di:

- **Pinjaman bank** — ketiganya biasanya diminta
- **Menilai usaha** — sebelum bekerja di sana atau bermitra
- **Mengelola usaha sendiri** — tahu kapan pertumbuhan menghabiskan kas
- **Merancang dasbor** — angka yang saling cocok, bukan sekadar berwarna`,

  feynman: {
    inti: `Kamu ingin mengenal seorang teman lama. Kamu bisa melihat **fotonya hari ini**: rumahnya, utangnya. Itu neraca. Kamu bisa mendengar **ceritanya setahun ini**: bekerja apa, menghasilkan berapa, menghabiskan berapa. Itu laba rugi. Atau kamu bisa membaca **mutasi rekeningnya**. Itu arus kas.

Tidak satu pun cukup sendirian. Orang bisa bergaji besar dan rekeningnya kosong karena baru membayar uang muka rumah.

Yang menarik, ketiganya **harus cocok**. Kalau ceritanya "menabung banyak" tetapi fotonya lebih miskin dari tahun lalu, ada bagian yang belum diceritakan.`,
    istilah: [
      { awam: 'hasil selama satu periode', teknis: 'laporan laba rugi' },
      { awam: 'keadaan pada satu tanggal', teknis: 'neraca (laporan posisi keuangan)' },
      { awam: 'asal dan tujuan uang tunai', teknis: 'laporan arus kas' },
      { awam: 'kemampuan membayar utang dekat', teknis: 'likuiditas' },
      { awam: 'laba dibanding uang pemilik', teknis: 'ROE' }
    ],
    uji: [
      'Kenapa usaha yang untung bisa kehabisan kas?',
      'Kenapa penyusutan ditambahkan kembali di arus kas?',
      'Kenapa satu rasio tanpa pembanding tidak berarti apa-apa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun ketiga laporan, memeriksa kecocokannya, dan membaca rasionya dengan hati-hati.',
    alat: ['Neraca saldo setelah penyesuaian', 'Neraca tahun lalu', 'Lembar kerja'],
    langkah: [
      { judul: 'Susun laba rugi',
        isi: `Penjualan sampai laba bersih.` },
      { judul: 'Masukkan labanya ke ekuitas',
        isi: `Dikurangi yang diambil pemilik.` },
      { judul: 'Susun neraca',
        isi: `Kedua sisinya harus sama.` },
      { judul: 'Susun arus kas dari laba',
        isi: `Tambah yang bukan kas, sesuaikan perubahan piutang, persediaan, dan utang.` },
      { judul: 'Cocokkan',
        isi: `Hasil arus kas harus sama dengan perubahan saldo kas.` }
    ],
    cek: [
      'Neraca seimbang',
      'Arus kas cocok dengan perubahan kas',
      'Rasio dibandingkan dengan tahun lalu atau usaha serupa',
      'Angka yang tidak biasa dijelaskan dengan catatan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — untung 12.500, kas malah turun 4.000',

  konsep: `
**Bagaimana ketiganya terkunci**

- Laba bersih menambah **ekuitas** di neraca
- Pengambilan pemilik menguranginya, tetapi **bukan** beban
- Perubahan kas di arus kas = selisih kas di dua neraca

**Tiga jenis arus kas**

| Jenis | Isi | Yang sehat |
|---|---|---|
| operasi | jual, beli, gaji | positif |
| investasi | mesin, kendaraan | sering negatif saat tumbuh |
| pendanaan | pinjaman, modal | tergantung tahapnya |

**Metode tidak langsung**

Mulai dari laba, lalu bertanya: bagian mana yang tidak lewat kas? Penyusutan mengurangi laba tanpa mengeluarkan uang, jadi ditambahkan. Piutang yang **naik** berarti penjualan yang belum dibayar, jadi dikurangkan. Utang ke pemasok yang naik berarti barang yang belum kita bayar, jadi ditambahkan.

**Rasio**

- **Rasio lancar** — aset lancar dibagi utang jangka pendek
- **Rasio cepat** — sama, tanpa persediaan
- **Hari piutang** — rata-rata lama pelanggan membayar
- **Marjin bersih** — laba dibagi penjualan

ROE bisa dipecah menjadi marjin × perputaran aset × pengungkit. Dua usaha dengan ROE sama bisa sangat berbeda: yang satu karena untungnya besar, yang lain karena utangnya banyak.

**Batasnya**

Neraca tidak memuat pelanggan setia, tim yang hebat, atau perkara hukum yang mungkin datang. Angkanya juga penuh taksiran. Susunan laporan diatur PSAK 201, arus kas PSAK 207.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`OP = [("laba bersih", laba), ("tambah penyusutan", 4000),
      ("piutang naik", -d["piutang"]),
      ("persediaan naik", -d["persediaan"]),
      ("utang usaha naik", -d["utang usaha"])]`,
      penjelasan: `
**Bagian 1**: laba kotor 42.000, laba usaha 14.000, laba bersih 12.500.

**Bagian 2**: neraca akhirnya timpang 1.500. Penyebabnya bukan salah hitung: pemilik mengambil uang dan belum mencatatnya. Laporan yang harus cocok **menemukan** hal seperti itu.

**Bagian 3**: dari laba 12.500, kas dari operasi hanya 7.500 karena piutang dan persediaan bertambah 11.000. Lalu 6.000 untuk peralatan, 4.000 untuk mencicil pinjaman, dan 1.500 untuk pemilik. Hasilnya −4.000, sama persis dengan perubahan kasnya.

**Bagian 4**: rasio lancar 3,33 tampak sangat aman. Tetapi kasnya tinggal 1.000; sebagian besar aset lancarnya adalah piutang dan barang. Pelanggan rata-rata membayar setelah 46 hari.

**Bagian 5**: ROE 32,1% berasal dari marjin 10,4%, perputaran 1,88, dan pengungkit 1,64.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tiga laporan yang saling mengunci: laba rugi,
# neraca, dan arus kas.
# ============================================
# saldo (ribu): awal dan akhir tahun
AWAL = {"kas": 5000, "piutang": 8000, "persediaan": 10000,
        "peralatan": 40000, "akumulasi": -8000, "utang usaha": -7000,
        "pinjaman": -20000, "modal": -20000, "laba ditahan": -8000}
AKHIR = {"kas": 1000, "piutang": 15000, "persediaan": 14000,
         "peralatan": 46000, "akumulasi": -12000, "utang usaha": -9000,
         "pinjaman": -16000, "modal": -20000}
LR = {"penjualan": 120000, "beban pokok": -78000, "gaji": -18000,
      "sewa": -6000, "penyusutan": -4000, "bunga": -1500}
laba = sum(LR.values())
print("1) Laba rugi")
kotor = LR["penjualan"] + LR["beban pokok"]
usaha = laba - LR["bunga"]
print(f"   penjualan {LR['penjualan']}, laba kotor {kotor},"
      f" laba usaha {usaha}, laba bersih {laba}")
AKHIR["laba ditahan"] = AWAL["laba ditahan"] - laba

print("\n2) Neraca")
aset = lambda S: sum(v for a, v in S.items() if a in (
    "kas", "piutang", "persediaan", "peralatan", "akumulasi"))
for n, S in (("awal", AWAL), ("akhir", AKHIR)):
    A = aset(S)
    print(f"   {n:<6} aset {A} | utang + ekuitas {A - sum(S.values())}")
bagi = -sum(AKHIR.values())
AKHIR["laba ditahan"] += bagi
print(f"   selisih {bagi}: diambil pemilik, belum dicatat")
print("   setelah dicatat, jumlah semua saldo:", sum(AKHIR.values()))

print("\n3) Arus kas: dari laba ke kas")
d = {a: AKHIR[a] - AWAL[a] for a in AWAL}
OP = [("laba bersih", laba), ("tambah penyusutan", 4000),
      ("piutang naik", -d["piutang"]), ("persediaan naik", -d["persediaan"]),
      ("utang usaha naik", -d["utang usaha"])]
for n, v in OP:
    print(f"   {n:<20} {v:+7}")
op = sum(v for _, v in OP)
inv, dana = -d["peralatan"], -d["pinjaman"] - bagi
print(f"   operasi {op:+}, investasi {inv:+}, pendanaan {dana:+}"
      f" = {op + inv + dana:+}")
print("   sama dengan perubahan kas:", op + inv + dana == d["kas"])

print("\n4) Rasio")
A, lancar = aset(AKHIR), AKHIR["kas"] + AKHIR["piutang"] + AKHIR["persediaan"]
E = -(AKHIR["modal"] + AKHIR["laba ditahan"])
for n, v in (("rasio lancar", lancar / 9000),
             ("rasio cepat", (lancar - AKHIR["persediaan"]) / 9000),
             ("utang / ekuitas", 25000 / E),
             ("hari piutang", AKHIR["piutang"] / 120000 * 365),
             ("hari persediaan", AKHIR["persediaan"] / 78000 * 365)):
    print(f"   {n:<16} {v:6.2f}")
print("\n5) ROE dipecah tiga (DuPont)")
m, p, u = laba / 120000, 120000 / A, A / E
print(f"   marjin {m:.1%} x perputaran {p:.2f} x pengungkit {u:.2f}"
      f" = {m * p * u:.1%} (langsung: {laba / E:.1%})")`
  },

  output: `1) Laba rugi
   penjualan 120000, laba kotor 42000, laba usaha 14000, laba bersih 12500

2) Neraca
   awal   aset 55000 | utang + ekuitas 55000
   akhir  aset 64000 | utang + ekuitas 65500
   selisih 1500: diambil pemilik, belum dicatat
   setelah dicatat, jumlah semua saldo: 0

3) Arus kas: dari laba ke kas
   laba bersih           +12500
   tambah penyusutan      +4000
   piutang naik           -7000
   persediaan naik        -4000
   utang usaha naik       +2000
   operasi +7500, investasi -6000, pendanaan -5500 = -4000
   sama dengan perubahan kas: True

4) Rasio
   rasio lancar       3.33
   rasio cepat        1.78
   utang / ekuitas    0.64
   hari piutang      45.62
   hari persediaan   65.51

5) ROE dipecah tiga (DuPont)
   marjin 10.4% x perputaran 1.88 x pengungkit 1.64 = 32.1% (langsung: 32.1%)`,

  proyek: [
    {
      nama: 'Neraca yang tidak pernah disusun (rencana bisnis Kewirausahaan)',
      isi: `Rencana bisnisku di Kewirausahaan memuat laba rugi simulasi untuk usaha susu sapi perah: penjualan Rp220,3 juta dan laba sebelum pajak Rp23,3 juta. Neracanya sengaja tidak kususun, karena nilai kandang, sapi, dan peralatannya belum pernah dihitung. Waktu itu kutulis sebagai kekurangan. Sekarang aku tahu persis apa yang hilang karenanya.

**Yang bisa dihitung dari laba rugi saja:**

- Marjin bersih: 23,3 / 220,3 = **10,6%**
- Yang diterima keluarga pemilik: gaji 72 ditambah laba 23,3 = **Rp95,3 juta** setahun

**Yang tidak bisa:**

- Apakah laba itu besar atau kecil? Tergantung modalnya. Kalau aset usahanya Rp200 juta, hasilnya sekitar 12% setahun. Kalau Rp800 juta, tidak sampai 3%. Kedua angka modal itu **permisalan**.
- Apakah labanya sudah benar? Kandang dan mesin perah menyusut. Karena nilainya tidak diketahui, penyusutannya juga tidak bisa dihitung dengan dasar yang jelas.

Untuk memulai, tidak perlu juru taksir. Satu lembar berisi lima baris sudah cukup: kas, sapi, kandang, peralatan, dan utang, masing-masing dengan taksiran dan cara menaksirnya. Neraca yang kasar tetapi jujur jauh lebih berguna daripada tidak ada.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan laba dengan uang di bank.',
      kenapa: 'Piutang, persediaan, dan mesin menyerap kas.',
      benar: 'Baca laporan arus kasnya juga.'
    },
    {
      salah: 'Mencatat pengambilan pemilik sebagai beban.',
      kenapa: 'Labanya tampak lebih kecil dari sebenarnya.',
      benar: 'Kurangi dari ekuitas, kecuali memang gaji yang wajar.'
    },
    {
      salah: 'Menilai rasio lancar tinggi sebagai aman.',
      kenapa: 'Isinya mungkin barang yang tidak laku.',
      benar: 'Lihat rasio cepat dan umur piutangnya.'
    },
    {
      salah: 'Membandingkan rasio warung dengan pabrik.',
      kenapa: 'Pola usahanya berbeda.',
      benar: 'Bandingkan dengan usaha sejenis atau diri sendiri tahun lalu.'
    }
  ],

  analogi: `Bayangkan **pemeriksaan kesehatan**.

Berat dan tekanan darahmu hari ini adalah neraca. Catatan makan dan olahraga setahun adalah laba rugi. Aliran darahnya adalah arus kas. Orang yang tampak kuat bisa pingsan karena **alirannya** terhenti sebentar, dan dokter yang hanya melihat berat badan tidak akan tahu sebabnya. Ketiganya dibaca bersama, dan dibandingkan dengan tahun lalu.`,

  latihan: [
    'Kalau piutang tidak naik sama sekali, berapa perubahan kasnya?',
    'Susun neraca pribadimu hari ini: aset, utang, dan ekuitas.',
    'Naikkan pinjaman 10.000 dan belikan peralatan. Rasio mana yang berubah?',
    'Cari laporan keuangan satu perusahaan terbuka. Apakah kas operasinya lebih besar dari labanya?'
  ],
  kunci: [
    {
      petunjuk: 'Cari baris "piutang naik" di arus kas. Berapa pengaruhnya terhadap kas?',
      jawab: `Perubahan kasnya sekarang −4.000, dan kenaikan piutang menyumbang −7.000.

Tanpa kenaikan itu: −4.000 + 7.000 = **+3.000**.`,
      bahasa: 'python',
      kode: `laba, susut, sedia, utang, inv, dana = 12500, 4000, -4000, 2000, -6000, -5500
for ket, piutang in (("piutang naik 7000", -7000), ("piutang tetap", 0), ("piutang turun 2000", 2000)): op = laba + susut + piutang + sedia + utang; print(f"{ket:<19} operasi {op:>+6}, perubahan kas {op + inv + dana:>+6}, kas akhir {5000 + op + inv + dana}")`,
      keluaran: `piutang naik 7000   operasi  +7500, perubahan kas  -4000, kas akhir 1000
piutang tetap       operasi +14500, perubahan kas  +3000, kas akhir 8000
piutang turun 2000  operasi +16500, perubahan kas  +5000, kas akhir 10000`,
      catatan: `**Labanya sama persis di ketiga baris: 12.500.** Yang berubah hanya kapan uangnya datang.

**Penjualan 7.000 itu nyata, tetapi uangnya masih di tangan pelanggan.** Usaha yang menjual sangat laris bisa kehabisan kas untuk menggaji orang.

**Yang bisa dilakukan minggu ini:** menagih. Itu lebih cepat dan lebih murah daripada mencari pinjaman.`
    },
    {
      petunjuk: 'Aset dinilai sebesar yang akan kamu terima kalau dijual hari ini, bukan harga belinya.',
      jawab: `**Contoh (ribu rupiah):**

| Aset | | Utang dan ekuitas | |
|---|---|---|---|
| dompet dan rekening | 850 | utang teman | 150 |
| piutang teman | 75 | cicilan ponsel, sisa | 900 |
| laptop (harga bekas) | 4.200 | **jumlah utang** | **1.050** |
| ponsel (harga bekas) | 1.300 | | |
| motor | 7.000 | **ekuitas** | **12.375** |
| **jumlah** | **13.425** | **jumlah** | **13.425** |

**Ekuitas = aset − utang.** Angka itu bukan nilaimu sebagai orang. Itu hanya foto barang dan utang di satu hari.

**Yang tidak bisa dimasukkan adalah yang paling besar:** ilmu, kesehatan, dan orang yang menyayangimu. Akuntansi tidak punya cara mengukurnya, dan mengakui batas itu.

**Buat lagi enam bulan kemudian.** Perubahannya lebih berguna daripada angkanya: apakah kas menipis karena membeli barang, atau karena habis untuk pengeluaran?`
    },
    {
      petunjuk: 'Peralatan naik 10.000 dan pinjaman naik 10.000. Rasio mana yang memuat salah satunya?',
      bahasa: 'python',
      kode: `def rasio(alat=46000, pinjam=16000, kas=1000, susut=12000):
    lancar = kas + 15000 + 14000; aset = lancar + alat - susut; utang = 9000 + pinjam; E = aset - utang; return {"rasio lancar": lancar / 9000, "utang/ekuitas": utang / E, "perputaran aset": 120000 / aset, "pengungkit": aset / E, "marjin": 12500 / 120000, "ROE": 12500 / E}
a, b = rasio(), rasio(alat=56000, pinjam=26000)
for k in a: print(f"{k:<16} {a[k]:.3f} -> {b[k]:.3f}  {'tetap' if abs(a[k] - b[k]) < 1e-9 else 'BERUBAH'}")
bunga = 10000 * .1; print(f"kalau bunganya 10% dan alatnya belum menghasilkan: laba {12500 - bunga:.0f}, ROE {(12500 - bunga) / (39000 - bunga):.3f}")`,
      keluaran: `rasio lancar     3.333 -> 3.333  tetap
utang/ekuitas    0.641 -> 0.897  BERUBAH
perputaran aset  1.875 -> 1.622  BERUBAH
pengungkit       1.641 -> 1.897  BERUBAH
marjin           0.104 -> 0.104  tetap
ROE              0.321 -> 0.321  tetap
kalau bunganya 10% dan alatnya belum menghasilkan: laba 11500, ROE 0.303`,
      catatan: `**Yang berubah: utang/ekuitas, perputaran aset, dan pengungkit.** Rasio lancar tetap, dengan anggapan pinjamannya jangka panjang.

**ROE tampak tidak berubah, tetapi susunannya berubah.** Asetnya kurang produktif dan utangnya lebih banyak, dan keduanya saling menutupi. Inilah gunanya memecah ROE menjadi tiga.

**Itu baru hari pertama.** Setelah bunganya berjalan, ROE turun, kecuali alatnya menghasilkan tambahan laba yang lebih besar daripada bunganya.`
    },
    {
      petunjuk: 'Buka laporan arus kas, cari "kas neto dari aktivitas operasi", lalu bandingkan dengan laba bersih beberapa tahun berturut-turut.',
      jawab: `**Cara mencarinya:** laporan tahunan perusahaan terbuka ada di situs Bursa Efek Indonesia dan di halaman "hubungan investor" perusahaannya. Ambil laporan yang sudah diaudit.

**Isi tabel ini untuk lima tahun:**

| Tahun | Laba bersih | Kas operasi | Kas / laba |
|---|---|---|---|
| | | | |

**Cara membacanya:**

| Pola | Biasanya berarti |
|---|---|
| kas lebih besar dari laba, setiap tahun | wajar untuk usaha yang banyak mesinnya, karena penyusutan tidak mengeluarkan uang |
| kas jauh di bawah laba, setahun | mungkin sedang tumbuh cepat; lihat piutang dan persediaannya |
| kas di bawah laba bertahun-tahun | **curigai**: penjualannya mungkin belum benar-benar dibayar |

**Baca juga catatan kaki tentang piutang.** Kalau piutang tumbuh jauh lebih cepat daripada penjualan, tanyakan kenapa.

**Bank dikecualikan.** Arus kas operasinya memuat simpanan dan pinjaman nasabah, jadi perbandingan ini tidak berlaku untuknya.

**Ini latihan membaca laporan, bukan saran membeli saham.**`
    }
  ]
});

TOPICS.push({
  id: 'akun-persediaan',
  judul: 'Menilai Persediaan & Beban Pokok',
  kategori: 'akun',
  tag: ['persediaan', 'FIFO', 'rata-rata bergerak', 'beban pokok penjualan', 'HPP', 'PSAK 202', 'stok opname'],
  ringkas: 'Barang yang sama dibeli dengan harga berbeda; mana yang dianggap terjual menentukan laba, dan salah hitung stok merusak dua tahun sekaligus.',

  fungsi: `**Membagi uang yang sudah dibelanjakan untuk barang menjadi dua: yang sudah terjual dan yang masih di gudang.**

Terpakai di:

- **Toko dan grosir** — beban terbesarnya biasanya beban pokok
- **Program kasir** — laba per barang bergantung pada cara ini
- **Hitung stok akhir tahun** — dan menemukan barang yang hilang
- **Menentukan harga jual** — harga beli yang mana yang dipakai?`,

  feynman: {
    inti: `Kamu punya tiga botol minyak goreng yang isinya sama persis. Dibeli Januari Rp10 ribu, Maret Rp12 ribu, Juni Rp15 ribu. Hari ini kamu menjual satu seharga Rp20 ribu. Untungnya berapa?

Bisa 10, 8, atau 5. Botolnya sama, uang yang masuk sama, tetapi jawabannya berbeda karena bergantung pada **botol mana yang kamu anggap terjual**.

Tidak ada jawaban yang "benar" secara alamiah. Karena itu akuntansi meminta dua hal: pilih satu cara yang wajar, lalu **jangan berganti-ganti** hanya supaya angkanya bagus.`,
    istilah: [
      { awam: 'biaya barang yang sudah terjual', teknis: 'beban pokok penjualan (HPP)' },
      { awam: 'yang dibeli duluan dianggap keluar duluan', teknis: 'FIFO' },
      { awam: 'harga rata-rata, dihitung ulang setiap membeli', teknis: 'rata-rata bergerak' },
      { awam: 'harga jual dikurangi biaya untuk menjualnya', teknis: 'nilai realisasi neto' },
      { awam: 'menghitung barang secara fisik', teknis: 'stok opname' }
    ],
    uji: [
      'Kenapa FIFO memberi laba lebih besar saat harga naik?',
      'Kenapa salah hitung stok tahun ini membuat laba tahun depan ikut salah?',
      'Kenapa barang yang tidak laku harus diturunkan nilainya sebelum terjual?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung beban pokok dengan FIFO dan rata-rata, menurunkan nilai barang usang, dan menaksir barang hilang.',
    alat: ['Kartu stok', 'Python atau lembar kerja'],
    langkah: [
      { judul: 'Catat setiap pembelian dengan harganya',
        isi: `Termasuk ongkos kirim sampai ke gudang.` },
      { judul: 'Pilih caranya',
        isi: `FIFO atau rata-rata; satu cara untuk barang sejenis.` },
      { judul: 'Hitung setiap penjualan',
        isi: `Ambil dari lapisan tertua, atau kalikan rata-ratanya.` },
      { judul: 'Hitung fisiknya',
        isi: `Bandingkan dengan catatan, catat selisihnya sebagai beban.` },
      { judul: 'Bandingkan dengan harga jual',
        isi: `Yang tidak bisa menutup biayanya diturunkan.` }
    ],
    cek: [
      'Beban pokok ditambah sisa sama dengan semua pembelian',
      'Caranya sama dengan tahun lalu',
      'Stok dihitung fisik sedikitnya setahun sekali',
      'Barang usang sudah diturunkan nilainya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — barang sama, laba 1.950 atau 1.763',

  konsep: `
**Persamaan dasarnya**

Stok awal + pembelian − stok akhir = beban pokok. Kalau stok akhir terlalu besar, beban pokok terlalu kecil, dan laba terlalu besar. Tahun depan kebalikannya, karena stok akhir itu menjadi stok awal.

**Cara menilai**

| Cara | Saat harga naik | Di Indonesia |
|---|---|---|
| FIFO | laba lebih besar, sisa mendekati harga kini | boleh |
| rata-rata | di tengah | boleh |
| LIFO | laba lebih kecil, sisa memakai harga lama | **tidak boleh** |
| identifikasi khusus | sesuai barangnya | untuk barang unik |

Aturannya di PSAK 202 (dulu PSAK 14). LIFO masih diperbolehkan di Amerika Serikat, jadi sering muncul di buku teks.

**Terus-menerus atau berkala**

Program kasir menghitung beban pokok setiap penjualan (perpetual). Toko tanpa program menghitungnya di akhir periode (periodik). Untuk FIFO hasilnya sama; untuk rata-rata berbeda, karena yang berkala memakai satu harga untuk semuanya.

**Yang lebih rendah**

Persediaan dicatat sebesar yang **lebih rendah** antara biaya dan nilai realisasi neto. Kerugian diakui begitu diketahui; keuntungan ditunggu sampai terjual.

**Untuk programmer**

FIFO adalah **antrean**, LIFO adalah **tumpukan**. Persis struktur data yang sama. Setiap pembelian menjadi satu lapisan berisi jumlah dan harga, dan satu penjualan bisa menghabiskan beberapa lapisan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`b = L[-1 if akhir else 0]        # ujung antrean atau puncak tumpukan
a = min(n, b[0])                 # satu penjualan bisa makan 2 lapisan
hpp += a * b[1]
b[0] -= a`,
      penjelasan: `
**Bagian 1**: empat cara membagi 3.700 yang sama. FIFO menganggap 2.650 sudah terjual, rata-rata bergerak 2.733. Laba kotornya berbeda 83, padahal barang dan uangnya persis sama.

**Bagian 2**: saat harga turun, FIFO justru memberi laba lebih kecil (1.600 dibanding 1.667).

**Bagian 3**: stok akhir tahun pertama kelebihan 300. Laba tahun itu 3.300, tahun berikutnya 2.700, dan jumlahnya tetap 6.000. Kesalahannya **menghapus dirinya sendiri** setelah dua tahun, tetapi keputusan yang diambil di tengahnya tidak.

**Bagian 4**: jaket lama dibeli 90 dan hanya bisa menghasilkan 70, jadi dicatat 70. Kaos yang akan untung tetap dicatat sebesar biayanya.

**Bagian 5**: dengan marjin biasanya 30%, seharusnya tersisa 12.000. Di gudang hanya ada 10.500. Selisihnya bisa rusak, salah catat, atau dicuri; angkanya tidak bilang yang mana.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menilai persediaan: barang yang sama, dibeli
# dengan harga berbeda. Yang terjual yang mana?
# ============================================
from collections import deque

GERAK = [("beli", 100, 10), ("jual", 60, 0), ("beli", 100, 12),
         ("jual", 90, 0), ("beli", 100, 15), ("jual", 80, 0)]
HARGA = 20


def fifo(G, akhir=False):
    L, hpp = deque(), 0
    for j, n, h in G:
        if j == "beli":
            L.append([n, h])
            continue
        while n:
            b = L[-1 if akhir else 0]
            a = min(n, b[0])
            hpp += a * b[1]
            b[0] -= a
            n -= a
            if not b[0]:
                L.pop() if akhir else L.popleft()
    return hpp, sum(n * h for n, h in L)


def rata(G):
    n = v = hpp = 0
    for j, m, h in G:
        if j == "beli":
            n, v = n + m, v + m * h
        else:
            c = m * v / n
            hpp += c
            n, v = n - m, v - c
    return hpp, v


def periodik(G):
    n = sum(m for j, m, _ in G if j == "beli")
    v = sum(m * h for j, m, h in G if j == "beli")
    s = sum(m for j, m, _ in G if j == "jual")
    return s * v / n, (n - s) * v / n


print("1) Harga beli naik: 10, 12, 15; terjual 230 @ 20")
jual = sum(m for j, m, _ in GERAK if j == "jual") * HARGA
print("   cara                 beban pokok   laba kotor   sisa barang")
for n, (h, s) in (("masuk dulu, keluar dulu", fifo(GERAK)),
                  ("rata-rata bergerak", rata(GERAK)),
                  ("rata-rata setahun", periodik(GERAK)),
                  ("masuk akhir, keluar dulu", fifo(GERAK, True))):
    print(f"   {n:<25}{h:7.0f}{jual - h:13.0f}{s:13.0f}"
          f"   (jumlah {h + s:.0f})")

print("\n2) Kalau harganya turun: 15, 12, 10")
T = [(j, n, {10: 15, 12: 12, 15: 10}.get(h, 0)) for j, n, h in GERAK]
print(f"   FIFO laba {jual - fifo(T)[0]:.0f},"
      f" rata-rata {jual - rata(T)[0]:.0f}")

print("\n3) Salah hitung stok akhir tahun")
beli = [5000, 5000]
STOK = [1000, 1000, 1000]                  # awal, akhir th 1, akhir th 2
for n, S in (("benar", STOK), ("stok th 1 kelebihan 300",
                               [1000, 1300, 1000])):
    L = [8000 - (S[t] + beli[t] - S[t + 1]) for t in (0, 1)]
    print(f"   {n:<24}: laba {L[0]}, {L[1]}, dua tahun {sum(L)}")

print("\n4) Nilai terendah antara biaya dan yang bisa didapat")
t = 0
for n, q, c, j, b in (("kaos", 50, 40, 70, 5), ("jaket lama", 20, 90, 80, 10),
                      ("topi", 30, 15, 16, 3)):
    v = min(c, j - b)
    t += q * (c - v)
    print(f"   {n:<11} biaya {c}, bisa didapat {j - b} -> dicatat {v}")
print("   penurunan nilai yang menjadi beban:", t)

print("\n5) Persediaan yang hilang")
awal, masuk, penjualan, marjin = 20000, 90000, 140000, .30
taksir = awal + masuk - penjualan * (1 - marjin)
print(f"   seharusnya tersisa {taksir:.0f}, dihitung di gudang 10500,"
      f" hilang {taksir - 10500:.0f}")`
  },

  output: `1) Harga beli naik: 10, 12, 15; terjual 230 @ 20
   cara                 beban pokok   laba kotor   sisa barang
   masuk dulu, keluar dulu     2650         1950         1050   (jumlah 3700)
   rata-rata bergerak          2733         1867          967   (jumlah 3700)
   rata-rata setahun           2837         1763          863   (jumlah 3700)
   masuk akhir, keluar dulu    2880         1720          820   (jumlah 3700)

2) Kalau harganya turun: 15, 12, 10
   FIFO laba 1600, rata-rata 1667

3) Salah hitung stok akhir tahun
   benar                   : laba 3000, 3000, dua tahun 6000
   stok th 1 kelebihan 300 : laba 3300, 2700, dua tahun 6000

4) Nilai terendah antara biaya dan yang bisa didapat
   kaos        biaya 40, bisa didapat 65 -> dicatat 40
   jaket lama  biaya 90, bisa didapat 70 -> dicatat 70
   topi        biaya 15, bisa didapat 13 -> dicatat 13
   penurunan nilai yang menjadi beban: 460

5) Persediaan yang hilang
   seharusnya tersisa 12000, dihitung di gudang 10500, hilang 1500`,

  proyek: [
    {
      nama: 'Dua struktur data, dua angka laba (Praktikum Struktur Data)',
      isi: `Di Praktikum Struktur Data pertemuan 4 aku membuat stack, dan sebuah linked list yang ternyata bekerja sebagai antrean. Isinya hanya angka. Aku tidak menyangka keduanya punya arti dalam rupiah.

Program di topik ini memakai **satu** fungsi untuk FIFO dan LIFO. Yang berbeda hanya dari ujung mana lapisan diambil:

| | Ambil dari | Beban pokok | Laba kotor |
|---|---|---|---|
| antrean (FIFO) | depan | 2.650 | 1.950 |
| tumpukan (LIFO) | belakang | 2.880 | 1.720 |

Selisih labanya 230 dari penjualan yang sama, hanya karena mengganti ujungnya.

Ada satu hal lagi yang baru kusadari. Tabel stok di Responsi 2 Basis Data hanya menyimpan **gram**, tanpa harga beli. Dengan tabel itu aku bisa menjawab "dagingnya cukup berapa hari?", tetapi tidak pernah bisa menjawab "menu ini untungnya berapa?". Yang kurang bukan satu kolom harga, karena harganya berubah setiap membeli. Yang kurang adalah satu **tabel pembelian**: tanggal, bahan, jumlah, harga.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Berganti cara penilaian supaya laba naik.',
      kenapa: 'Laporan tahun-tahunnya tidak bisa dibandingkan.',
      benar: 'Ganti hanya kalau lebih sesuai, dan jelaskan akibatnya.'
    },
    {
      salah: 'Menyimpan hanya harga beli terakhir di tabel barang.',
      kenapa: 'Laba barang lama ikut salah.',
      benar: 'Simpan setiap pembelian sebagai lapisan.'
    },
    {
      salah: 'Membiarkan barang usang bernilai penuh.',
      kenapa: 'Kerugiannya disembunyikan ke tahun depan.',
      benar: 'Turunkan ke nilai realisasi neto.'
    },
    {
      salah: 'Mempercayai stok di komputer.',
      kenapa: 'Barang rusak dan hilang tidak mencatat dirinya sendiri.',
      benar: 'Hitung fisiknya secara berkala.'
    }
  ],

  analogi: `Bayangkan **termos besar yang terus diisi ulang**.

Kopi pagi, kopi siang, dan kopi sore dituang ke termos yang sama. Saat kamu minum secangkir, itu kopi yang mana? Kalau termosnya diaduk, setiap cangkir adalah **campurannya**: rata-rata bergerak. Kalau keran di bawah dan tidak pernah diaduk, yang keluar lebih dulu adalah yang masuk lebih dulu. Kopinya sama saja di lidah; yang berbeda hanya cara kamu menghitungnya.`,

  latihan: [
    'Hitung FIFO dengan tangan: beli 10 @ 5, beli 10 @ 7, jual 15. Berapa sisanya?',
    'Tambahkan ongkos kirim 50 untuk pembelian kedua. Bagaimana harga per unitnya berubah?',
    'Ubah program supaya menolak penjualan yang melebihi stok.',
    'Rancang tabel pembelian dan penjualan yang bisa menghasilkan beban pokok FIFO.'
  ],
  kunci: [
    {
      petunjuk: 'Ambil dari pembelian yang paling lama dulu sampai habis, baru dari yang berikutnya.',
      jawab: `- 10 pertama dari harga 5: 10 × 5 = 50
- 5 berikutnya dari harga 7: 5 × 7 = 35
- **Beban pokok: 85**
- **Sisa: 5 buah @ 7 = 35**
- Diperiksa: 85 + 35 = 120, sama dengan jumlah pembelian (50 + 70)

| Cara | Beban pokok | Sisa |
|---|---|---|
| FIFO | 85 | 35 |
| rata-rata (120 / 20 = 6) | 90 | 30 |
| LIFO | 95 | 25 |

**Jumlah kedua kolomnya selalu 120.** Cara menilai hanya menentukan berapa yang menjadi beban **sekarang** dan berapa yang ditunda.

**Kebiasaan yang berguna:** selalu periksa jumlah itu. Kalau tidak 120, ada langkah yang salah.`
    },
    {
      petunjuk: 'Ongkos kirim masuk ke harga barang, bukan menjadi beban tersendiri. Bagi rata ke semua barang di kiriman itu.',
      jawab: `Memakai angka soal sebelumnya, pembelian kedua 10 buah @ 7:

- (70 + 50) / 10 = **12 per buah**, naik dari 7`,
      bahasa: 'python',
      kode: `def fifo(L, jual):
    L, h = [list(x) for x in L], 0
    for b in L: a = min(jual, b[0]); h += a * b[1]; b[0] -= a; jual -= a
    return h, sum(n * p for n, p in L)
for ket, L in (("soal 1, tanpa ongkos", [(10, 5), (10, 7)]), ("soal 1, ongkos 50", [(10, 5), (10, 7 + 50 / 10)])): h, s = fifo(L, 15); print(f"{ket:<22} harga kedua {L[1][1]:>4}: beban pokok {h:.0f}, sisa {s:.0f}")
print("di program halaman ini: 100 buah @ 12 menjadi", 12 + 50 / 100)`,
      keluaran: `soal 1, tanpa ongkos   harga kedua    7: beban pokok 85, sisa 35
soal 1, ongkos 50      harga kedua 12.0: beban pokok 110, sisa 60
di program halaman ini: 100 buah @ 12 menjadi 12.5`,
      catatan: `**Kenapa tidak langsung menjadi beban?** Ongkos itu dikeluarkan untuk membuat barangnya sampai di gudang. Sebagian barangnya belum terjual, jadi sebagian ongkosnya juga belum menjadi beban.

**Pembelian kecil sangat dirugikan oleh ongkos kirim.** Ongkos yang sama menambah 5 per buah untuk 10 buah, tetapi hanya 0,5 untuk 100 buah. Itu alasan sebenarnya orang membeli banyak sekaligus.

**Ongkos kirim ke pembeli berbeda:** itu beban penjualan, dan tidak masuk harga persediaan.`
    },
    {
      petunjuk: 'Periksa jumlah seluruh stok **sebelum** mengurangi lapisan mana pun. Kalau tidak, sebagian lapisan sudah terlanjur berkurang.',
      bahasa: 'python',
      kode: `from collections import deque
class Gudang:
    def __init__(s): s.L = deque()
    def stok(s): return sum(n for n, _ in s.L)
    def beli(s, n, h): s.L.append([n, h])
    def jual(s, n):
        if n <= 0: raise ValueError("jumlah harus lebih dari nol")
        if n > s.stok(): raise ValueError(f"diminta {n}, hanya ada {s.stok()}")
        h = 0
        while n: b = s.L[0]; a = min(n, b[0]); h += a * b[1]; b[0] -= a; n -= a; b[0] or s.L.popleft()
        return h
g = Gudang(); g.beli(100, 10); g.beli(100, 12); print("jual 60, beban pokok", g.jual(60), "| stok", g.stok())
for n in (150, 0, 140):
    try: print(f"jual {n}, beban pokok", g.jual(n), "| stok", g.stok())
    except ValueError as e: print(f"jual {n} ditolak: {e} | stok tetap", g.stok())`,
      keluaran: `jual 60, beban pokok 600 | stok 140
jual 150 ditolak: diminta 150, hanya ada 140 | stok tetap 140
jual 0 ditolak: jumlah harus lebih dari nol | stok tetap 140
jual 140, beban pokok 1600 | stok 0`,
      catatan: `**Program di halaman ini tidak memeriksanya.** Kalau diminta lebih, ia akan mengambil dari antrean kosong dan berhenti dengan galat, setelah sebagian stoknya terlanjur dikurangi.

**Di toko sungguhan, menolak tidak selalu benar.** Kalau barangnya jelas ada di tangan pembeli, berarti catatannya yang salah. Izinkan dengan alasan, dan tandai barangnya untuk dihitung ulang.

**Dengan banyak kasir,** pemeriksaan dan pengurangannya harus terjadi dalam satu transaksi basis data. Kalau tidak, dua kasir bisa sama-sama melihat "sisa 1".`
    },
    {
      petunjuk: 'Simpan setiap pembelian sebagai lapisan. Setiap penjualan mencatat dari lapisan mana saja ia mengambil.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:"); db.executescript("""CREATE TABLE lapisan(id INTEGER PRIMARY KEY, barang TEXT, tanggal TEXT, jumlah INT CHECK(jumlah > 0), harga INT);
CREATE TABLE jual(id INTEGER PRIMARY KEY, barang TEXT, tanggal TEXT, jumlah INT, harga INT); CREATE TABLE ambil(jual INT REFERENCES jual, lapisan INT REFERENCES lapisan, jumlah INT, PRIMARY KEY(jual, lapisan));
CREATE VIEW sisa AS SELECT l.*, l.jumlah - COALESCE((SELECT SUM(jumlah) FROM ambil WHERE lapisan = l.id), 0) AS ada FROM lapisan l;
INSERT INTO lapisan VALUES(1,'kopi','03-01',100,10),(2,'kopi','03-08',100,12),(3,'kopi','03-20',100,15);""")
def jual(id, tgl, n):
    with db:
        db.execute("INSERT INTO jual VALUES(?,'kopi',?,?,20)", (id, tgl, n))
        for l, ada in db.execute("SELECT id, ada FROM sisa WHERE barang='kopi' AND ada > 0 AND tanggal <= ? ORDER BY tanggal, id", (tgl,)).fetchall():
            a = min(n, ada); n -= a
            if a: db.execute("INSERT INTO ambil VALUES(?,?,?)", (id, l, a))
        if n: raise ValueError(f"kurang {n}")
jual(1, "03-05", 60); jual(2, "03-10", 90); jual(3, "03-25", 80)
for b in db.execute("SELECT j.id, j.tanggal, j.jumlah, GROUP_CONCAT(a.jumlah || ' @ ' || l.harga, ' + '), SUM(a.jumlah * l.harga) FROM jual j JOIN ambil a ON a.jual = j.id JOIN lapisan l ON l.id = a.lapisan GROUP BY j.id"): print("jual", b)
print("beban pokok", db.execute("SELECT SUM(a.jumlah * l.harga) FROM ambil a JOIN lapisan l ON l.id = a.lapisan").fetchone()[0], "| sisa barang", db.execute("SELECT SUM(ada * harga) FROM sisa").fetchone()[0])
try: jual(4, "03-26", 500)
except ValueError as e: print("jual 500:", e, "| baris penjualan tetap", db.execute("SELECT COUNT(*) FROM jual").fetchone()[0])`,
      keluaran: `jual (1, '03-05', 60, '60 @ 10', 600)
jual (2, '03-10', 90, '40 @ 10 + 50 @ 12', 1000)
jual (3, '03-25', 80, '50 @ 12 + 30 @ 15', 1050)
beban pokok 2650 | sisa barang 1050
jual 500: kurang 430 | baris penjualan tetap 3`,
      catatan: `**Beban pokoknya 2.650 dan sisanya 1.050,** sama dengan hasil program di halaman ini.

**Tabel \`ambil\` itu kuncinya.** Dengan mencatat dari lapisan mana, kamu bisa menjelaskan setiap angka, dan bisa mengembalikan barang ke lapisan **asalnya** kalau ada retur.

**"Sisa" dihitung, tidak disimpan.** Kalau barangnya sangat banyak dan lambat, barulah simpan sisanya di kolom, dengan pemeriksaan malam yang membandingkannya.`
    }
  ]
});

TOPICS.push({
  id: 'akun-biaya',
  judul: 'Akuntansi Biaya untuk Keputusan',
  kategori: 'akun',
  tag: ['akuntansi biaya', 'activity based costing', 'biaya relevan', 'pengungkit operasi', 'overhead', 'biaya bersama', 'varians'],
  ringkas: 'Biaya satu produk bergantung pada cara membagi biaya bersama, dan untuk mengambil keputusan hanya biaya yang berubah yang perlu dilihat.',

  fungsi: `**Mengetahui produk mana yang benar-benar menghasilkan, dan menghindari keputusan yang tampak hemat tetapi merugikan.**

Terpakai di:

- **Menentukan harga** — terutama untuk pesanan khusus yang rumit
- **Menutup produk atau cabang** — apakah biayanya ikut hilang?
- **Anggaran dan evaluasi** — kenapa biayanya melebihi rencana?
- **Biaya layanan awan** — membagi satu tagihan ke beberapa tim`,

  feynman: {
    inti: `Lima orang makan bersama dan tagihannya dibagi rata. Kamu hanya memesan teh. Temanmu memesan steak. "Bagi rata" itu mudah, dan **kamu yang membayari steaknya**.

Di pabrik, listrik, gudang, dan bagian administrasi juga dibagi rata ke semua produk. Produk sederhana yang dibuat banyak-banyak membayari produk rumit yang dibuat sedikit. Di laporan, yang sederhana tampak kurang untung. Lalu seseorang memutuskan untuk menghentikannya.

Kesalahan kedua lebih halus. Kamu sudah membayar tiket bioskop dan filmnya jelek. "Sayang kalau keluar." Padahal uangnya hilang juga kalau kamu bertahan. Yang tersisa untuk diputuskan hanya **dua jam ke depan**.`,
    istilah: [
      { awam: 'biaya yang dipakai bersama banyak produk', teknis: 'overhead (biaya tidak langsung)' },
      { awam: 'membagi biaya menurut kegiatan yang memakainya', teknis: 'activity-based costing (ABC)' },
      { awam: 'biaya yang berubah karena keputusan ini', teknis: 'biaya relevan' },
      { awam: 'sudah keluar dan tidak bisa kembali', teknis: 'biaya hangus (sunk cost)' },
      { awam: 'hasil yang dilepas karena memilih ini', teknis: 'biaya peluang' }
    ],
    uji: [
      'Kenapa produk rumit sering tampak menguntungkan padahal tidak?',
      'Kenapa pesanan di bawah biaya rata-rata kadang layak diterima?',
      'Kenapa menutup bagian yang rugi bisa memperbesar kerugian?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membagi overhead menurut kegiatan, memilih biaya yang relevan, dan membaca pengungkit operasi serta selisih anggaran.',
    alat: ['Data biaya per kegiatan', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Pisahkan biaya langsung',
        isi: `Bahan dan tenaga yang jelas untuk produk itu.` },
      { judul: 'Kelompokkan overhead per kegiatan',
        isi: `Menyiapkan mesin, mengurus pesanan, merancang.` },
      { judul: 'Cari pemicunya',
        isi: `Banyak pesanan, jam mesin, jam desain.` },
      { judul: 'Untuk keputusan, buang yang tidak berubah',
        isi: `Sewa yang tetap dibayar tidak relevan.` },
      { judul: 'Tambahkan yang dilepas',
        isi: `Kalau kapasitasnya penuh, penjualan yang batal adalah biaya.` }
    ],
    cek: [
      'Pemicu biaya masuk akal untuk kegiatannya',
      'Biaya hangus tidak ikut dipertimbangkan',
      'Kapasitas diperiksa sebelum menerima pesanan murah',
      'Selisih anggaran dipecah sebelum menyalahkan orang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kaos khusus: biaya 54 atau 171?',

  konsep: `
**Menggolongkan biaya**

| Menurut | Golongan |
|---|---|
| hubungan ke produk | langsung, tidak langsung |
| perubahan volume | variabel, tetap, campuran |
| keputusan | relevan, tidak relevan |

Satu biaya bisa masuk beberapa golongan. Gaji penjaga malam: tidak langsung, tetap, dan tidak relevan untuk pesanan tambahan.

**ABC**

Biaya bersama dikumpulkan per kegiatan, lalu dibagikan menurut pemicunya. Lebih adil, tetapi mengumpulkan datanya butuh kerja. Layak kalau produknya beragam dan overhead-nya besar.

**Keputusan yang sering muncul**

- **Terima pesanan khusus** — harga dibanding biaya variabel, selama kapasitas ada
- **Buat sendiri atau beli** — hanya biaya yang hilang kalau membeli
- **Hentikan satu bagian** — bandingkan sumbangannya, bukan laba setelah dibagi rata

Semua ini untuk **jangka pendek**. Usaha yang selalu menjual sedikit di atas biaya variabel tidak akan pernah menutup biaya tetapnya.

**Pengungkit operasi**

Pengungkit = sumbangan / laba. Nilai 4 berarti penjualan turun 10%, laba turun 40%. Usaha perangkat lunak biasanya tinggi: biaya tetap besar, biaya per pengguna kecil. Titik impas sudah dibahas di Kewirausahaan.

**Selisih anggaran**

Selisih harga = jumlah nyata × (harga nyata − harga rencana). Selisih pemakaian = (jumlah nyata − jumlah rencana) × harga rencana. Keduanya sering **berhubungan**: bahan murah yang jelek lebih banyak terbuang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`abc = v["bahan"] + sum(b * pakai(p, k) / sum(pakai(q, k) for q in P)
                       for b, k in KEG.values()) / v["n"]`,
      penjelasan: `
**Bagian 1**: menurut jam, kaos khusus berbiaya 54,3 dan dijual 80; tampak untung. Menurut kegiatan, biayanya **171**. Hampir semua desain dan pengurusan pesanan terjadi karena kaos khusus. Kaos polos yang tampak pas-pasan sebenarnya hanya berbiaya 36,3.

**Bagian 2**: biaya rata-rata 50, tawarannya 40. Kalau mesinnya longgar, menerima menambah laba 2.000. Kalau kapasitasnya hanya 1.100, seratus penjualan biasa batal dan labanya **turun** 1.000.

**Bagian 3**: bagian "antar" tampak rugi 700 setelah dibebani biaya bersama. Kalau ditutup, laba usaha justru turun dari 6.800 ke 6.000, karena biaya bersamanya tetap ada dan sumbangan 800-nya hilang.

**Bagian 4**: dua usaha dengan laba 20.000 yang sama. Penjualan turun 10% membuat laba yang satu turun 35%, yang lain 15%.

**Bagian 5**: biayanya melebihi anggaran 350. Pembelian menghemat 1.150, pemakaian boros 1.500. Memuji bagian pembelian dan menegur bagian produksi mungkin keliru: bahannya bisa jadi lebih jelek.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Akuntansi biaya: berapa biaya satu produk, dan
# biaya mana yang relevan untuk keputusan?
# ============================================
print("1) Biaya bersama dibagi rata atau menurut kegiatan?")
P = {"kaos polos": dict(n=900, bahan=30, jam=.5, pesanan=3, desain=0,
                        harga=60),
     "kaos khusus": dict(n=100, bahan=35, jam=.5, pesanan=50, desain=40,
                         harga=80)}
KEG = {"mesin": (6000, "jam"), "urus pesanan": (5300, "pesanan"),
       "desain": (8000, "desain")}
total = sum(b for b, _ in KEG.values())
jam = {p: v["n"] * v["jam"] for p, v in P.items()}
pakai = lambda p, k: jam[p] if k == "jam" else P[p][k]
for p, v in P.items():
    rata = v["bahan"] + total * jam[p] / sum(jam.values()) / v["n"]
    abc = v["bahan"] + sum(b * pakai(p, k) / sum(pakai(q, k) for q in P)
                           for b, k in KEG.values()) / v["n"]
    print(f"   {p:<12} menurut jam {rata:6.1f} | menurut kegiatan"
          f" {abc:6.1f} | harga jual {v['harga']}")

print("\n2) Terima pesanan khusus di bawah biaya rata-rata?")
tetap, var, n = 20000, 30, 1000
print(f"   biaya rata-rata {var + tetap / n:.0f}, tawaran 40 untuk 200 buah")
for kap in (1300, 1100):
    batal = max(0, n + 200 - kap)
    print(f"   kapasitas {kap}: laba bertambah"
          f" {200 * (40 - var) - batal * (60 - var)}")

print("\n3) Menutup bagian yang rugi")
BAG = {"cuci": (50000, 30000, 6000), "setrika": (20000, 14000, 2000),
       "antar": (10000, 7500, 1700)}      # jual, variabel, tetap sendiri
bersama = 12000
s = sum(v[0] for v in BAG.values())
for b, (j, v, t) in BAG.items():
    k = j - v - t
    print(f"   {b:<8} sumbangan {k:6}, setelah beban bersama"
          f" {k - bersama * j / s:6.0f}")
semua = sum(j - v - t for j, v, t in BAG.values()) - bersama
tanpa = semua - (10000 - 7500 - 1700)
print(f"   laba semua {semua}, tanpa 'antar' {tanpa}")

print("\n4) Pengungkit operasi: penjualan turun 10%")
for n_, var_, fix in (("banyak biaya tetap", .30, 50000),
                      ("banyak biaya variabel", .70, 10000)):
    L = lambda s: s * (1 - var_) - fix
    a, b = L(100000), L(90000)
    print(f"   {n_:<22}: laba {a:.0f} -> {b:.0f} ({b / a - 1:+.0%}),"
          f" impas {fix / (1 - var_):.0f}")

print("\n5) Selisih anggaran: harga atau pemakaian?")
std_q, std_p, act_q, act_p, unit = 2, 10, 2.3, 9, 500
print(f"   anggaran {unit * std_q * std_p:.0f}, nyata"
      f" {unit * act_q * act_p:.0f}")
print(f"   selisih harga {unit * act_q * (act_p - std_p):+.0f},"
      f" selisih pemakaian {unit * (act_q - std_q) * std_p:+.0f}")`
  },

  output: `1) Biaya bersama dibagi rata atau menurut kegiatan?
   kaos polos   menurut jam   49.3 | menurut kegiatan   36.3 | harga jual 60
   kaos khusus  menurut jam   54.3 | menurut kegiatan  171.0 | harga jual 80

2) Terima pesanan khusus di bawah biaya rata-rata?
   biaya rata-rata 50, tawaran 40 untuk 200 buah
   kapasitas 1300: laba bertambah 2000
   kapasitas 1100: laba bertambah -1000

3) Menutup bagian yang rugi
   cuci     sumbangan  14000, setelah beban bersama   6500
   setrika  sumbangan   4000, setelah beban bersama   1000
   antar    sumbangan    800, setelah beban bersama   -700
   laba semua 6800, tanpa 'antar' 6000

4) Pengungkit operasi: penjualan turun 10%
   banyak biaya tetap    : laba 20000 -> 13000 (-35%), impas 71429
   banyak biaya variabel : laba 20000 -> 17000 (-15%), impas 33333

5) Selisih anggaran: harga atau pemakaian?
   anggaran 10000, nyata 10350
   selisih harga -1150, selisih pemakaian +1500`,

  proyek: [
    {
      nama: 'Haruskah tahu susu dihentikan? (rencana bisnis Kewirausahaan)',
      isi: `Rencana bisnisku untuk usaha susu sapi perah punya dua pertanyaan yang waktu itu kujawab dengan perasaan. Sekarang bisa kujawab dengan hitungan.

**Pertama, tahu susu.** Setahun hanya menghasilkan Rp1.200.000, dikurangi bahan Rp240.000 dan iklan Rp900.000, sisa Rp60.000. Kecil sekali. Tetapi bahannya kolostrum yang memang tidak bisa dijual, jadi tidak ada penjualan lain yang dikorbankan. Kalau dihentikan, laba usaha **turun** Rp60.000, bukan naik. Mempertahankannya benar.

Yang belum kuhitung: waktu membuatnya. Kalau butuh 30 jam setahun, hasilnya Rp2.000 per jam. Kalau waktu itu bisa dipakai untuk mencari pelanggan susu, jawabannya mungkin berbalik. Itulah biaya peluang, dan ia tidak pernah muncul di laporan.

**Kedua, seberapa rapuh usahanya?**

| Ukuran | Nilai |
|---|---|
| sumbangan (penjualan − biaya variabel) | Rp103,4 juta |
| laba sebelum pajak | Rp23,3 juta |
| pengungkit operasi | **4,4** |
| penjualan boleh turun sampai impas | 22,5% |

Kalau penjualan turun 10%, laba turun **44%**, menjadi sekitar Rp12,9 juta. Satu sapi yang berhenti berproduksi beberapa bulan bisa menyebabkan penurunan sebesar itu. Angkanya dari laba rugi simulasi, jadi kesimpulannya sekuat asumsinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membagi overhead menurut satu ukuran untuk produk yang beragam.',
      kenapa: 'Produk sederhana mensubsidi yang rumit.',
      benar: 'Bagi menurut kegiatan yang memicunya.'
    },
    {
      salah: 'Meneruskan proyek karena sudah telanjur mahal.',
      kenapa: 'Uang yang lalu tidak kembali.',
      benar: 'Bandingkan biaya dan hasil dari sekarang ke depan.'
    },
    {
      salah: 'Menutup bagian yang rugi di laporan.',
      kenapa: 'Biaya bersamanya pindah ke bagian lain.',
      benar: 'Lihat sumbangannya dulu.'
    },
    {
      salah: 'Menolak semua pesanan di bawah biaya rata-rata.',
      kenapa: 'Kapasitas kosong tidak menghasilkan apa-apa.',
      benar: 'Bandingkan dengan biaya variabelnya.'
    }
  ],

  analogi: `Bayangkan **mobil yang ditumpangi bersama ke kampus**.

Bensin dibagi rata berempat, padahal satu orang minta diantar memutar lima kilometer. Itu masalah pembagian biaya. Lalu ada orang kelima yang mau ikut dan membayar sedikit saja. Selama kursinya kosong, terima; mobilnya **tetap berangkat** juga. Tetapi kalau ia harus menggusur orang yang membayar penuh, ceritanya berbeda.`,

  latihan: [
    'Berapa harga kaos khusus supaya menutup biaya menurut kegiatan ditambah 20%?',
    'Cari tawaran terendah yang masih layak saat kapasitasnya 1.100.',
    'Buat contoh di mana menutup satu bagian memang benar.',
    'Pilih satu keputusanmu yang bertahan karena "sayang sudah telanjur". Apa biaya relevannya?'
  ],
  kunci: [
    {
      petunjuk: 'Biaya menurut kegiatannya sudah dihitung di halaman ini: 171,0 per kaos. Kalikan dengan 1,2.',
      jawab: '171,0 × 1,2 = **205,2**, atau sekitar Rp205 ribu. Harga jualnya sekarang hanya Rp80 ribu.',
      bahasa: 'python',
      kode: `bahan, n, per_pesanan, desain = 35, 100, 5300 / 53, 8000 / 40; mesin = 6000 * 50 / 500
def biaya(n, pesanan, revisi): return bahan + (mesin * n / 100 + per_pesanan * pesanan + desain * revisi) / n
b = biaya(100, 50, 40); print(f"biaya {b:.1f} | tambah 20% dari biaya: {b * 1.2:.1f} | supaya untungnya 20% dari harga: {b / .8:.1f}")
for ket, p, r in (("sekarang: 50 pesanan, 40 desain", 50, 40), ("minimal 10 kaos per pesanan", 10, 40), ("pilih dari 8 desain jadi", 50, 8), ("keduanya", 10, 8)): print(f"   {ket:<33} biaya {biaya(100, p, r):>5.1f}, harga {biaya(100, p, r) * 1.2:>5.1f}")`,
      keluaran: `biaya 171.0 | tambah 20% dari biaya: 205.2 | supaya untungnya 20% dari harga: 213.8
   sekarang: 50 pesanan, 40 desain   biaya 171.0, harga 205.2
   minimal 10 kaos per pesanan       biaya 131.0, harga 157.2
   pilih dari 8 desain jadi          biaya 107.0, harga 128.4
   keduanya                          biaya  67.0, harga  80.4`,
      catatan: `**"Tambah 20%" punya dua arti.** 20% dari biaya menghasilkan 205,2. Untung 20% dari **harga jual** menghasilkan 213,8. Tanyakan yang mana sebelum menghitung.

**Harga 205 mungkin tidak laku.** Sebelum menyerah, lihat apa yang membuatnya mahal: 80 dari 171 itu desain, dan 50 lagi mengurus pesanan kecil.

**Mengubah aturannya lebih ampuh daripada menaikkan harga.** Dengan pesanan minimal 10 kaos dan desain yang sudah jadi, harganya bisa jauh di bawah separuhnya.

**Cara lain:** pisahkan biayanya di nota. "Kaos Rp65 ribu, biaya desain Rp200 ribu sekali." Pelanggan yang memesan 30 kaos akan mengerti.`
    },
    {
      petunjuk: 'Dengan kapasitas 1.100, menerima 200 buah berarti menolak 100 pembeli biasa. Berapa kerugian itu?',
      jawab: `- Pembeli biasa yang batal: 1.000 + 200 − 1.100 = 100
- Yang hilang dari mereka: 100 × (60 − 30) = 3.000
- Biaya membuat 200 buah: 200 × 30 = 6.000
- Harga terendah: (6.000 + 3.000) / 200 = **45**`,
      bahasa: 'python',
      kode: `laba = lambda harga, kap, n=200: n * (harga - 30) - max(0, 1000 + n - kap) * (60 - 30)
for kap in (1300, 1100, 1000): impas = next(h for h in range(20, 100) if laba(h, kap) >= 0); print(f"kapasitas {kap}: mulai layak di harga {impas}, tawaran 40 menghasilkan {laba(40, kap):+}")
print("kapasitas 1100, kalau pesanannya hanya 100 buah @ 40:", f"{laba(40, 1100, 100):+}")`,
      keluaran: `kapasitas 1300: mulai layak di harga 30, tawaran 40 menghasilkan +2000
kapasitas 1100: mulai layak di harga 45, tawaran 40 menghasilkan -1000
kapasitas 1000: mulai layak di harga 60, tawaran 40 menghasilkan -4000
kapasitas 1100, kalau pesanannya hanya 100 buah @ 40: +1000`,
      catatan: `**45 adalah titik impas, bukan harga yang bagus.** Di angka itu kamu bekerja lebih banyak untuk hasil yang sama.

**Baris terakhir menunjukkan tawar-menawar yang lebih baik:** "Kami bisa 100 buah di harga 40." Kapasitasnya pas, dan tidak ada pelanggan lama yang ditolak.

**Yang tidak masuk hitungan:** pelanggan biasa yang ditolak mungkin tidak kembali. Dan pembeli biasa yang mendengar harga 40 akan bertanya kenapa ia membayar 60.`
    },
    {
      petunjuk: 'Ada dua keadaan: sumbangannya sendiri sudah negatif, atau tempatnya bisa dipakai untuk sesuatu yang lebih menghasilkan.',
      bahasa: 'python',
      kode: `BAG = {"cuci": (50000, 30000, 6000), "setrika": (20000, 14000, 2000), "antar": (10000, 8600, 1900)}; bersama = 12000
def laba(B, tambah=0): return sum(j - v - t for j, v, t in B.values()) - bersama + tambah
tanpa = lambda b: {k: v for k, v in BAG.items() if k != b}
print("sumbangan:", {b: j - v - t for b, (j, v, t) in BAG.items()}, "| laba", laba(BAG)); print("tutup antar:", laba(tanpa("antar"))); print("tutup setrika:", laba(tanpa("setrika")), "| tutup setrika, ruangnya untuk cuci karpet (+6500):", laba(tanpa("setrika"), 6500))
for hilang in (0, .02, .05): j, v, _ = BAG["cuci"]; print(f"tutup antar, {hilang:.0%} pelanggan cuci ikut pergi: laba {laba(tanpa('antar')) - (j - v) * hilang:.0f}")`,
      keluaran: `sumbangan: {'cuci': 14000, 'setrika': 4000, 'antar': -500} | laba 5500
tutup antar: 6000
tutup setrika: 1500 | tutup setrika, ruangnya untuk cuci karpet (+6500): 8000
tutup antar, 0% pelanggan cuci ikut pergi: laba 6000
tutup antar, 2% pelanggan cuci ikut pergi: laba 5600
tutup antar, 5% pelanggan cuci ikut pergi: laba 5000`,
      catatan: `**Antar di contoh ini benar ditutup:** sumbangannya −500, bahkan sebelum menanggung beban bersama.

**Setrika sumbangannya positif, tetapi tetap layak ditutup** kalau ruangnya bisa menghasilkan 6.500. Itu namanya biaya kesempatan.

**Baris terakhir adalah yang paling sering dilupakan.** Orang memakai jasa cuci **karena** ada antar-jemput. Kalau beberapa persen saja ikut pergi, menutupnya menjadi keputusan yang salah.

**Jadi sebelum menutup, tanyakan ke dua puluh pelanggan:** "Kalau tidak ada antar-jemput, apakah masih mencuci di sini?"`
    },
    {
      petunjuk: 'Coret dulu semua yang sudah dibayar dan tidak bisa kembali. Lihat hanya yang ada di depan.',
      jawab: `**Contoh:** melanjutkan kursus daring yang sudah dibayar Rp600 ribu, padahal materinya ternyata tidak cocok. Baru selesai 30%.

| | Lanjut | Berhenti |
|---|---|---|
| Rp600 ribu | sudah keluar | sudah keluar |
| Waktu | 14 jam lagi | 0 |
| Yang didapat | sedikit; materinya sudah kamu tahu | 14 jam untuk belajar yang dibutuhkan |

**Baris pertama sama di kedua kolom, jadi tidak relevan.** Yang relevan hanya 14 jam ke depan, dan apa lagi yang bisa kamu lakukan dengannya.

**Kenapa terasa berat?** Berhenti terasa seperti mengakui salah. Padahal keputusan dulu dibuat dengan yang kamu tahu waktu itu.

**Pertanyaan yang menolong:** "Kalau hari ini kursus ini diberikan gratis kepadaku, dan aku sudah tahu isinya, apakah aku akan mengambilnya?" Kalau tidak, berhenti.

**Hati-hati memakainya untuk segala hal.** Kuliah yang berat di semester lima bukan "sayang sudah telanjur". Manfaatnya sebagian besar masih **di depan**, dan justru tinggal sedikit lagi.`
    }
  ]
});

TOPICS.push({
  id: 'akun-kas-pajak',
  judul: 'Rekonsiliasi Bank, Kas Kecil, PPN & Utang',
  kategori: 'akun',
  tag: [
    'rekonsiliasi bank',
    'kas kecil',
    'imprest',
    'PPN',
    'PPh final',
    'utang bank',
    'anuitas',
    'obligasi',
    'jurnal khusus'
  ],
  ringkas: 'Urusan uang sehari-hari: mencocokkan bank, mengelola kas kecil, memungut pajak, dan mencicil utang.',
  fungsi: `**Yang dikerjakan bagian keuangan setiap minggu, di luar laporan besar.**

Terpakai di:

- **Ujian Pengantar Akuntansi** — rekonsiliasi bank dan kas kecil hampir selalu keluar
- **Membuat aplikasi kasir atau keuangan** — PPN dan cicilan harus tepat sampai rupiah
- **Usaha sendiri** — tahu pajak apa yang berlaku`,
  feynman: {
    inti: `**Rekonsiliasi bank**: kamu dan temanmu sama-sama mencatat utang. Catatannya beda. Belum tentu ada yang curang. Mungkin kamu sudah mencatat, dan ia **belum tahu**. Jadi betulkan masing-masing sampai bertemu di angka yang sama.

**Kas kecil**: toples berisi Rp500 ribu untuk beli air dan bensin. Aturannya: uang + struk **selalu** Rp500 ribu. Kalau tidak, ada yang hilang.

**PPN**: kamu hanya **dititipi** pajak oleh pembeli. Pajak yang kamu bayar saat kulakan boleh dikurangkan. Sisanya disetor.

**Cicilan**: jumlah yang sama setiap bulan, tetapi isinya berubah. Awalnya hampir semua bunga, akhirnya hampir semua pokok.`,
    istilah: [
      {
        awam: 'ia belum tahu',
        teknis: 'setoran dalam perjalanan, cek beredar'
      },
      {
        awam: 'uang + struk selalu tetap',
        teknis: 'sistem dana tetap (imprest)'
      },
      {
        awam: 'pajak titipan dari pembeli',
        teknis: 'PPN keluaran'
      },
      {
        awam: 'pajak yang kubayar saat kulakan',
        teknis: 'PPN masukan'
      },
      {
        awam: 'cicilan yang isinya berubah',
        teknis: 'anuitas'
      }
    ],
    uji: [
      'Mana dari selisih bank yang perlu dijurnal, dan mana yang tidak?',
      'Kenapa PPN bukan pendapatan dan bukan beban penjual?',
      'Kenapa di awal cicilan pokoknya hampir tidak berkurang?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membuat rekonsiliasi bank, mengisi ulang kas kecil, menghitung PPN, dan menyusun tabel cicilan.',
    alat: [
      'Spreadsheet atau Python 3'
    ],
    langkah: [
      {
        judul: 'Cocokkan satu per satu',
        isi: 'Rekening koran dan buku kas. Tandai yang ada di keduanya.'
      },
      {
        judul: 'Betulkan sisi bank',
        isi: 'Tambah setoran yang belum masuk, kurangi cek yang belum dicairkan.'
      },
      {
        judul: 'Betulkan sisi buku',
        isi: 'Biaya administrasi, bunga, dan salah catat.'
      },
      {
        judul: 'Jurnal hanya sisi buku',
        isi: 'Yang di sisi bank akan beres sendiri.'
      },
      {
        judul: 'Isi ulang kas kecil',
        isi: 'Jumlahkan struknya. Isi sebesar itu, bukan jumlah bulat.'
      },
      {
        judul: 'Hitung PPN satu bulan',
        isi: 'Keluaran dikurangi masukan.'
      },
      {
        judul: 'Buat tabel cicilan',
        isi: 'Bunga dihitung dari sisa pokok. Saldo akhir harus nol.'
      }
    ],
    cek: [
      'Kedua saldo yang sudah dibetulkan sama persis',
      'Uang dan struk kas kecil genap',
      'Saldo terakhir cicilan nol'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Rekonsiliasi bank**

| Selisih | Dibetulkan di | Dijurnal? |
|---|---|---|
| Setoran dalam perjalanan | bank (+) | tidak |
| Cek beredar | bank (−) | tidak |
| Biaya administrasi | buku (−) | ya |
| Bunga atau transfer masuk | buku (+) | ya |
| Salah catat di buku | buku (±) | ya |

**Kas kecil (dana tetap)**: jurnal hanya saat dibentuk dan saat **diisi ulang**. Pengeluaran kecil cukup dikumpulkan struknya.

**PPN**

- PPN terutang = PPN keluaran − PPN masukan
- Sejak 2025 tarif di undang-undang **12%**. Untuk barang dan jasa yang **bukan mewah**, dasar pengenaannya 11/12 dari harga (PMK 131/2024), sehingga beban sebenarnya **11%**.
- Yang memungut hanya **Pengusaha Kena Pajak**. Omzet sampai Rp4,8 miliar setahun boleh tidak mendaftar.

**PPh final UMKM**

- **0,5%** dari omzet, untuk omzet sampai Rp4,8 miliar setahun (PP 55/2022, diubah dengan PP 20/2026)
- Orang pribadi: Rp500 juta pertama setahun tidak dikenai

Aturan siapa yang boleh memakai dan sampai kapan sudah beberapa kali berubah. Untuk urusan sungguhan, periksa situs DJP. Halaman ini hanya bahan belajar.

**Utang jangka panjang**

- **Anuitas**: cicilan tetap = P × i / (1 − (1 + i)⁻ⁿ)
- Bagian yang jatuh tempo dalam setahun dipindah ke **utang lancar**
- **Obligasi**: utang yang dipecah dan dijual. Kalau bunga pasar lebih tinggi dari kupon, harganya di bawah nominal (**diskonto**).

**Jurnal khusus**: penjualan kredit, pembelian kredit, penerimaan kas, dan pengeluaran kas dicatat di buku terpisah. Yang tidak cocok masuk jurnal umum.

**Bunga flat dan efektif**: "bunga flat 1% per bulan" dihitung dari pokok **awal** terus-menerus. Bunga sebenarnya jauh lebih tinggi, bisa mendekati dua kali lipatnya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `harga = 250000
dpp = harga * 11 / 12
print("dasar %.2f  PPN %.0f  dibayar pembeli %.0f" % (dpp, dpp * 0.12, harga + dpp * 0.12))

termasuk = 277500                                 # harga di label sudah termasuk pajak
print("dari harga termasuk pajak: harga asli %.0f, PPN %.0f" % (termasuk / 1.11, termasuk - termasuk / 1.11))
print("cara yang salah: 11%% x %d = %.0f" % (termasuk, termasuk * 0.11))`,
      penjelasan: `Baris terakhir adalah kesalahan yang sangat umum. Kalau harga sudah **termasuk** pajak, pajaknya bukan 11% dari angka itu, melainkan 11/111-nya.

Untuk aplikasi kasir, simpan harga dan pajak sebagai bilangan bulat rupiah, bukan pecahan. Tentukan juga pembulatannya di satu tempat saja: per barang atau per struk. Kalau dicampur, totalnya selisih beberapa rupiah dan tidak ada yang bisa menemukan sebabnya.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. Rekonsiliasi bank ----------
buku = [("S1", 5000000), ("C101", -1200000), ("S2", 2500000), ("C102", -750000), ("C103", -540000), ("S3", 1800000)]
bank = [("S1", 5000000), ("C101", -1200000), ("S2", 2500000), ("C103", -450000), ("ADM", -15000), ("BUNGA", 8200)]
b, k = dict(buku), dict(bank)
saldo_buku, saldo_bank = sum(b.values()), sum(k.values())
di_bank = {i: v for i, v in b.items() if i not in k}
di_buku = {i: v for i, v in k.items() if i not in b}
salah = {i: k[i] - b[i] for i in b if i in k and k[i] != b[i]}
print("== Rekonsiliasi bank ==")
print("saldo buku %d | saldo bank %d | selisih %d" % (saldo_buku, saldo_bank, saldo_buku - saldo_bank))
print("belum dikenal bank :", di_bank)
print("belum ada di buku  :", di_buku, "| salah catat:", salah)
A, B = saldo_bank + sum(di_bank.values()), saldo_buku + sum(di_buku.values()) + sum(salah.values())
print("setelah dibetulkan : bank %d, buku %d, cocok: %s" % (A, B, A == B))

# ---------- 2. Kas kecil ----------
DANA, struk, tunai = 500000, {"bensin": 120000, "air galon": 57000, "fotokopi": 43500}, 275000
pakai = sum(struk.values()); beda = DANA - pakai - tunai
print("\n== Kas kecil ==\nstruk %d + tunai %d = %d dari %d -> selisih %d" % (pakai, tunai, pakai + tunai, DANA, beda))
print("isi ulang %d: beban %d, selisih kas %d" % (DANA - tunai, pakai, beda))

# ---------- 3. PPN dan PPh final ----------
ppn = lambda harga: round(harga * 11 / 12 * 0.12)
jual, beli = [12000000, 8500000, 4000000], [9000000, 3000000]
print("\n== PPN sebulan ==\nkeluaran %d - masukan %d = disetor %d" % (sum(map(ppn, jual)), sum(map(ppn, beli)), sum(map(ppn, jual)) - sum(map(ppn, beli))))
omzet, sudah, total = [70e6] * 12, 0, 0
for bulan, o in enumerate(omzet, 1):
    kena = max(0, sudah + o - 500e6) - max(0, sudah - 500e6); sudah += o; total += kena * 0.005
    if kena and kena < o: print("PPh final orang pribadi: mulai kena di bulan ke-%d, baru dari %d" % (bulan, kena))
print("setahun omzet %d -> PPh final %d" % (sum(omzet), total))

# ---------- 4. Cicilan anuitas ----------
def tabel(P, i, n):
    c, s, baris = P * i / (1 - (1 + i) ** -n), P, []
    for t in range(1, n + 1):
        bunga = s * i; s -= c - bunga; baris.append((t, c, bunga, c - bunga, s))
    return baris
T = tabel(100e6, 0.01, 60)
print("\n== Pinjaman 100 juta, 1% per bulan dari sisa pokok, 60 bulan ==\nbulan   cicilan     bunga     pokok      sisa")
for t in (1, 30, 60): print("%5d %9.0f %9.0f %9.0f %9.0f" % T[t - 1])
print("sisa pokok yang jatuh tempo tahun depan (utang lancar): %.0f" % (T[0][4] + T[0][3] - T[11][4]))
flat = 100e6 / 60 + 100e6 * 0.01                                       # bunga flat 1%
a, z = 0.0, 0.1
for _ in range(80):                                                     # cari bunga efektifnya
    m = (a + z) / 2
    a, z = (m, z) if 100e6 * m / (1 - (1 + m) ** -60) < flat else (a, m)
print("flat 1%% per bulan: cicilan %.0f, bunga sebenarnya %.2f%% per bulan" % (flat, m * 100))

# ---------- 5. Harga obligasi ----------
harga = lambda pasar: sum(80 / (1 + pasar) ** t for t in range(1, 6)) + 1000 / (1 + pasar) ** 5
print("\n== Obligasi nominal 1000, kupon 8%, 5 tahun ==\n" + "  ".join("bunga pasar %d%%: %.0f" % (p * 100, harga(p)) for p in (0.06, 0.08, 0.10)))`
  },
  output: `== Rekonsiliasi bank ==
saldo buku 6810000 | saldo bank 5843200 | selisih 966800
belum dikenal bank : {'C102': -750000, 'S3': 1800000}
belum ada di buku  : {'ADM': -15000, 'BUNGA': 8200} | salah catat: {'C103': 90000}
setelah dibetulkan : bank 6893200, buku 6893200, cocok: True

== Kas kecil ==
struk 220500 + tunai 275000 = 495500 dari 500000 -> selisih 4500
isi ulang 225000: beban 220500, selisih kas 4500

== PPN sebulan ==
keluaran 2695000 - masukan 1320000 = disetor 1375000
PPh final orang pribadi: mulai kena di bulan ke-8, baru dari 60000000
setahun omzet 840000000 -> PPh final 1700000

== Pinjaman 100 juta, 1% per bulan dari sisa pokok, 60 bulan ==
bulan   cicilan     bunga     pokok      sisa
    1   2224445   1000000   1224445  98775555
   30   2224445    590418   1634026  57407822
   60   2224445     22024   2202421         0
sisa pokok yang jatuh tempo tahun depan (utang lancar): 15529024
flat 1% per bulan: cicilan 2666667, bunga sebenarnya 1.69% per bulan

== Obligasi nominal 1000, kupon 8%, 5 tahun ==
bunga pasar 6%: 1084  bunga pasar 8%: 1000  bunga pasar 10%: 924`,
  proyek: [
    {
      nama: 'Selisih yang ada penjelasannya (percobaan untuk catatan ini)',
      isi: `Saat menyusun contoh rekonsiliasi, aku sengaja menukar dua angka: 450.000 tercatat 540.000. Selisihnya 90.000, dan **habis dibagi 9**. Itu trik lama akuntan: selisih yang habis dibagi 9 sering berarti ada angka yang tertukar.

Bunga flat adalah kejutan yang lebih pribadi. "Satu persen" di brosur ternyata sekitar 1,7% per bulan kalau dihitung dari sisa utang. Ini kusimpan untuk dipakai di luar kuliah.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menjurnal cek yang belum dicairkan.',
      kenapa: 'Cek itu sudah tercatat di buku. Banknya yang belum tahu.',
      benar: 'Jurnal hanya penyesuaian di sisi buku.'
    },
    {
      salah: 'Mencatat PPN yang dipungut sebagai pendapatan.',
      kenapa: 'Itu uang titipan, dan omzetmu terlihat lebih besar dari sebenarnya.',
      benar: 'Catat sebagai utang pajak sampai disetor.'
    },
    {
      salah: 'Membandingkan pinjaman dari persentase bunganya saja.',
      kenapa: 'Flat, efektif, dan biaya di muka tidak bisa dibandingkan langsung.',
      benar: 'Bandingkan total yang dibayar, atau hitung bunga efektifnya.'
    }
  ],
  analogi: `**Rekonsiliasi** seperti dua orang mencocokkan jam. Bukan mencari siapa yang salah, tetapi mencari tahu kenapa berbeda.

**PPN** seperti kamu menalangi iuran kelas. Uangnya lewat tanganmu, tetapi bukan milikmu.

**Cicilan** seperti menguras bak yang bocor masuk. Di awal, hampir semua yang kamu timba hanya mengimbangi air yang masuk. Makin surut baknya, makin terasa hasilnya.`,
  latihan: [
    'Buat rekonsiliasi: saldo bank 8.200.000, buku 7.650.000, cek beredar 900.000, setoran dalam perjalanan 400.000, biaya bank 25.000, dan transfer masuk 75.000.',
    'Hitung PPN dari harga label Rp55.500 yang sudah termasuk pajak.',
    'Susun tabel cicilan Rp12 juta, 1% per bulan, 3 kali bayar.',
    'Cari satu iklan pinjaman, lalu hitung bunga efektifnya.'
  ],
  kunci: [
    {
      petunjuk: 'Kerjakan kedua sisi terpisah. Yang belum diketahui bank dibetulkan di sisi bank, yang belum kamu catat dibetulkan di sisi buku.',
      jawab: `| Sisi bank | | Sisi buku | |
|---|---|---|---|
| saldo bank | 8.200.000 | saldo buku | 7.650.000 |
| setoran dalam perjalanan | +400.000 | transfer masuk | +75.000 |
| cek beredar | −900.000 | biaya bank | −25.000 |
| **seharusnya** | **7.700.000** | **seharusnya** | **7.700.000** |

**Cocok.** Jadi kas yang benar 7.700.000, bukan salah satu dari kedua saldo awalnya.

**Jurnal yang perlu dibuat hanya dari sisi buku:**

- Debit kas 75.000, kredit piutang (atau pendapatan, tergantung transfernya apa)
- Debit beban administrasi 25.000, kredit kas 25.000

**Setoran dan cek beredar tidak dijurnal,** karena di bukumu sudah benar. Bank yang belum mengetahuinya.

**Cek yang beredar lebih dari beberapa bulan** perlu ditanyakan. Mungkin hilang, dan penerimanya menunggu dalam diam.`
    },
    {
      petunjuk: 'Harga labelnya sudah 111% dari harga asli. Jadi dibagi, bukan dikurangi 11%.',
      jawab: `- Harga sebelum pajak: 55.500 / 1,11 = **50.000**
- PPN: 55.500 − 50.000 = **5.500**`,
      bahasa: 'python',
      kode: `label = 55500; dasar = round(label / 1.11); print("sebelum pajak", dasar, "| PPN", label - dasar, "| cara yang salah, 11% dari label:", round(label * .11))
print("lewat aturannya: 12% x 11/12 x", dasar, "=", round(dasar * 11 / 12 * .12))
beda = [h for h in range(1000, 100001, 500) if round(round(h / 1.11) * 11 / 12 * .12) + round(h / 1.11) != h]; print(f"harga label yang meleset karena pembulatan: {len(beda)} dari {len(range(1000, 100001, 500))}")`,
      keluaran: `sebelum pajak 50000 | PPN 5500 | cara yang salah, 11% dari label: 6105
lewat aturannya: 12% x 11/12 x 50000 = 5500
harga label yang meleset karena pembulatan: 18 dari 199`,
      catatan: `**Kesalahan yang sering: 11% × 55.500 = 6.105.** Itu menghitung pajak dari harga yang sudah termasuk pajak.

**Untuk program:** hitung dasarnya dulu dan bulatkan, lalu **PPN = label − dasar**. Dengan begitu jumlahnya pasti tepat sama dengan yang dibayar pembeli.

**Nota dengan banyak barang** menambah masalah lain: membulatkan per barang bisa berbeda beberapa rupiah dari membulatkan totalnya. Pilih satu cara, tulis, dan pakai di mana-mana.`
    },
    {
      petunjuk: 'Cari dulu cicilan tetapnya dengan rumus anuitas. Lalu setiap bulan: bunga = sisa × 1%, pokok = cicilan − bunga.',
      jawab: 'Cicilan = 12.000.000 × 0,01 / (1 − 1,01⁻³) = **4.080.265**',
      bahasa: 'python',
      kode: `P, i, n = 12_000_000, .01, 3; c = round(P * i / (1 - (1 + i) ** -n)); s = P; tb = 0
print("bulan   cicilan     bunga      pokok        sisa")
for t in range(1, n + 1):
    b = round(s * i); bayar = c if t < n else s + b; s -= bayar - b; tb += b; print(f"{t:>5} {bayar:>9,} {b:>9,} {bayar - b:>10,} {s:>11,}")
print(f"bunga seluruhnya {tb:,}")`,
      keluaran: `bulan   cicilan     bunga      pokok        sisa
    1 4,080,265   120,000  3,960,265   8,039,735
    2 4,080,265    80,397  3,999,868   4,039,867
    3 4,080,266    40,399  4,039,867           0
bunga seluruhnya 240,796`,
      catatan: `**Bunganya mengecil setiap bulan, pokoknya membesar,** karena bunga hanya dihitung dari yang belum dibayar.

**Cicilan terakhir disesuaikan** supaya sisanya tepat nol. Karena pembulatan, jumlahnya bisa berbeda satu dua rupiah dari yang lain. Kalau tidak disesuaikan, pinjamannya menyisakan Rp1 selamanya.

**Bandingkan dengan bunga "flat" 1%:** bunganya 3 × 120.000 = 360.000. Jauh lebih mahal, dengan angka persen yang sama.`
    },
    {
      petunjuk: 'Jangan percaya angka persen di iklannya. Tulis uang yang benar-benar kamu terima dan yang harus dibayar setiap bulan, lalu cari bunganya.',
      jawab: '**Contoh isi iklan** (angka karangan, tetapi bentuknya sangat umum): "Pinjam Rp5 juta, bunga hanya 2% per bulan, 12 bulan, biaya admin 5%."',
      bahasa: 'python',
      kode: `def efektif(terima, cicil, n):
    a, z = 0, 1
    for _ in range(100): m = (a + z) / 2; a, z = (m, z) if cicil * (1 - (1 + m) ** -n) / m > terima else (a, m)
    return m
P, n = 5_000_000, 12; cicil = P / n + P * .02
for ket, terima in (("menurut iklan, tanpa admin", P), ("setelah dipotong admin 5%", P * .95)): m = efektif(terima, cicil, n); print(f"{ket:<27} terima {terima:>9,.0f}, bayar 12 x {cicil:,.0f} -> {m:.2%} per bulan, setahun {(1 + m) ** 12 - 1:.0%}")
print(f"jumlah yang dibayar {cicil * n:,.0f} untuk uang {P * .95:,.0f}")`,
      keluaran: `menurut iklan, tanpa admin  terima 5,000,000, bayar 12 x 516,667 -> 3.48% per bulan, setahun 51%
setelah dipotong admin 5%   terima 4,750,000, bayar 12 x 516,667 -> 4.36% per bulan, setahun 67%
jumlah yang dibayar 6,200,000 untuk uang 4,750,000`,
      catatan: `**"2% per bulan" ternyata lebih dari 4%.** Dua hal menyembunyikannya: bunganya dihitung dari pinjaman awal walaupun pokoknya sudah berkurang (flat), dan biaya adminnya dipotong di depan.

**Yang harus dicari di iklan mana pun:**

- Uang yang **masuk ke rekeningmu**, bukan jumlah pinjamannya
- Jumlah seluruh cicilan
- Denda keterlambatan, dan apakah ada batasnya
- Apakah penyelenggaranya terdaftar di OJK. Periksa di situs OJK, bukan dari logo di iklannya

**Kalau iklannya tidak menyebut jumlah yang diterima,** itu sudah menjadi jawaban.`
    }
  ]
});

TOPICS.push({
  id: 'akun-tutup-buku',
  judul: 'Jurnal Penutup, Perusahaan Dagang & Siklus Lengkap',
  kategori: 'akun',
  tag: [
    'jurnal penutup',
    'jurnal pembalik',
    'perusahaan dagang',
    'siklus akuntansi',
    'neraca lajur',
    'retur',
    'diskon',
    'perubahan ekuitas',
    'akun nominal'
  ],
  ringkas: 'Menutup satu periode sampai siap dibuka lagi, lengkap dengan akun khas toko.',
  fungsi: `**Tahap terakhir yang sering terlewat: mengosongkan papan skor sebelum pertandingan berikutnya.**

Terpakai di:

- **Ujian dan praktikum** — satu siklus lengkap dari bukti sampai neraca penutup
- **Aplikasi akuntansi** — fitur "tutup buku" yang tidak boleh salah
- **Toko** — retur, potongan, dan ongkos angkut`,
  feynman: {
    inti: `Papan skor bola menunjukkan gol **pertandingan ini**. Setelah selesai, skornya dicatat di klasemen, lalu papannya **dikosongkan**.

- **Papan skor**: pendapatan, beban, prive. Mulai dari nol setiap periode.
- **Klasemen**: kas, utang, modal. Terus berlanjut.

**Jurnal penutup** adalah memindahkan skor ke klasemen dan mengosongkan papannya.

Kalau lupa, laba tahun ini bercampur dengan laba tahun lalu.`,
    istilah: [
      {
        awam: 'papan skor',
        teknis: 'akun nominal (sementara)'
      },
      {
        awam: 'klasemen',
        teknis: 'akun riil (permanen)'
      },
      {
        awam: 'memindahkan skor',
        teknis: 'jurnal penutup'
      },
      {
        awam: 'wadah sebelum masuk klasemen',
        teknis: 'ikhtisar laba rugi'
      },
      {
        awam: 'membalik catatan akhir tahun',
        teknis: 'jurnal pembalik'
      }
    ],
    uji: [
      'Akun mana yang masih punya saldo setelah penutupan?',
      'Kenapa prive ditutup ke modal, bukan ke ikhtisar laba rugi?',
      'Apa gunanya jurnal pembalik, dan apakah wajib?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyelesaikan satu siklus akuntansi toko, dari transaksi sampai neraca saldo setelah penutupan.',
    alat: [
      'Buku berkolom atau spreadsheet',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Kelompokkan akunnya',
        isi: 'Nominal atau riil? Tulis di samping setiap akun.'
      },
      {
        judul: 'Catat transaksi toko',
        isi: 'Beli, jual, retur, potongan, dan ongkos.'
      },
      {
        judul: 'Buat penyesuaian',
        isi: 'Sewa terpakai dan persediaan akhir.'
      },
      {
        judul: 'Susun laporannya',
        isi: 'Laba rugi, perubahan ekuitas, lalu neraca. Urutannya tidak bisa ditukar.'
      },
      {
        judul: 'Tulis empat jurnal penutup',
        isi: 'Pendapatan, beban, laba, dan prive.'
      },
      {
        judul: 'Periksa neraca saldo sekali lagi',
        isi: 'Hanya akun riil yang tersisa.'
      }
    ],
    cek: [
      'Semua akun nominal bersaldo nol',
      'Modal akhir sama dengan yang di laporan perubahan ekuitas',
      'Neraca seimbang'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Siklus lengkap**

- Bukti transaksi → jurnal → buku besar → neraca saldo
- Penyesuaian → laporan keuangan
- **Penutup** → neraca saldo setelah penutupan → (pembalik) → periode baru

**Empat jurnal penutup**

| Ditutup | Debit | Kredit |
|---|---|---|
| Pendapatan | Pendapatan | Ikhtisar laba rugi |
| Beban | Ikhtisar laba rugi | Beban |
| Laba | Ikhtisar laba rugi | Modal |
| Prive | Modal | Prive |

**Akun khas perusahaan dagang**

- Penjualan, **retur penjualan**, **potongan penjualan** (keduanya mengurangi penjualan)
- Beban pokok penjualan
- Beban angkut keluar. Ongkos angkut **masuk** menjadi bagian harga persediaan.

**Dua cara mencatat persediaan**

| | Perpetual | Periodik |
|---|---|---|
| Beban pokok | dicatat setiap penjualan | dihitung di akhir |
| Butuh | sistem kasir | hitung fisik |
| Barang hilang | terlihat sebagai selisih | tersembunyi di beban pokok |

Rumus periodik: persediaan awal + pembelian bersih − persediaan akhir.

**Syarat pembayaran 2/10, n/30**: potongan 2% kalau dibayar dalam 10 hari, lunas paling lambat 30 hari.

**Laporan perubahan ekuitas**: modal awal + laba − prive = modal akhir. Ia jembatan antara laba rugi dan neraca.

**Jurnal pembalik** dibuat di hari pertama periode baru untuk penyesuaian tertentu, misalnya gaji terutang. Tidak wajib, tetapi membuat pencatatan berikutnya bisa dilakukan seperti biasa.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `beban_gaji, utang_gaji = 0, 3000000                  # tahun lalu: gaji terutang 3 juta sudah menjadi beban
beban_gaji -= 3000000; utang_gaji -= 3000000         # 1 Januari: jurnal pembalik
beban_gaji += 5000000                                # gajian biasa: beban 5 juta, kas 5 juta
print("beban gaji tahun ini:", beban_gaji, "| utang tersisa:", utang_gaji)`,
      penjelasan: `Petugas yang membayar gaji tidak perlu tahu bahwa sebagian adalah beban tahun lalu. Ia mencatat seperti biasa, dan hasilnya tetap benar: hanya 2 juta yang menjadi beban tahun ini.

Tanpa pembalik, ia harus ingat memecah pembayaran menjadi dua akun. Itu mudah terlupa di bulan Januari yang sibuk.

Di aplikasi modern, pembalik biasanya dibuat otomatis dari penyesuaian yang ditandai.`
    }
  ],
  kode: {
    python: String.raw`from collections import defaultdict
S = defaultdict(int)                                    # debit positif, kredit negatif
JENIS = {"Kas": "R", "Piutang": "R", "Persediaan": "R", "Sewa dimuka": "R", "Utang": "R", "Modal": "R",
         "Penjualan": "N", "Retur": "N", "Potongan": "N", "Beban pokok": "N", "Beban angkut": "N", "Beban sewa": "N", "Prive": "N", "Ikhtisar": "N"}
def jurnal(ket, **akun):
    baris = {k.replace("_", " "): v for k, v in akun.items()}
    assert sum(baris.values()) == 0, "tidak seimbang: " + ket
    for a, v in baris.items(): assert a in JENIS, a; S[a] += v

# ---------- Transaksi toko sebulan (ribu rupiah, perpetual) ----------
jurnal("setor modal", Kas=50000, Modal=-50000)
jurnal("sewa 5 bulan", Sewa_dimuka=10000, Kas=-10000)
jurnal("beli 100 unit @200 kredit", Persediaan=20000, Utang=-20000)
jurnal("ongkos angkut masuk", Persediaan=1000, Kas=-1000)              # harga pokok menjadi 210
jurnal("jual 60 unit @350 kredit 2/10", Piutang=21000, Penjualan=-21000)
jurnal("beban pokoknya", Beban_pokok=12600, Persediaan=-12600)
jurnal("retur 4 unit", Retur=1400, Piutang=-1400)
jurnal("barang kembali", Persediaan=840, Beban_pokok=-840)
jurnal("dibayar hari ke-8, potongan 2%", Kas=19208, Potongan=392, Piutang=-19600)
jurnal("ongkos kirim ke pembeli", Beban_angkut=500, Kas=-500)
jurnal("bayar utang", Utang=12000, Kas=-12000)
jurnal("prive", Prive=1500, Kas=-1500)
# ---------- Penyesuaian ----------
jurnal("sewa sebulan", Beban_sewa=2000, Sewa_dimuka=-2000)
fisik = 42
jurnal("2 unit hilang", Beban_pokok=(44 - fisik) * 210, Persediaan=-(44 - fisik) * 210)

bersih = -S["Penjualan"] - S["Retur"] - S["Potongan"]
kotor = bersih - S["Beban pokok"]; laba = kotor - S["Beban angkut"] - S["Beban sewa"]
print("== Laba rugi (ribu) ==\npenjualan bersih %d | beban pokok %d | laba kotor %d | laba bersih %d" % (bersih, S["Beban pokok"], kotor, laba))
modal_akhir = -S["Modal"] + laba - S["Prive"]
print("== Perubahan ekuitas ==\n%d + %d - %d = %d" % (-S["Modal"], laba, S["Prive"], modal_akhir))

# ---------- Penutup ----------
print("\n== Jurnal penutup ==")
def tutup(akun, ke):
    v = S[akun]; S[akun] -= v; S[ke] += v
    print("%-12s -> %-9s %6d" % (akun, ke, abs(v)))
for a in ("Penjualan", "Retur", "Potongan", "Beban pokok", "Beban angkut", "Beban sewa"): tutup(a, "Ikhtisar")
tutup("Ikhtisar", "Modal"); tutup("Prive", "Modal")
print("\n== Neraca saldo setelah penutupan ==")
for a, v in S.items():
    if v: print("%-12s %7s %7s" % (a, v if v > 0 else "", -v if v < 0 else ""))
print("akun nominal kosong semua:", all(S[a] == 0 for a, j in JENIS.items() if j == "N"), "| modal cocok:", -S["Modal"] == modal_akhir, "| seimbang:", sum(S.values()) == 0)

# ---------- Kalau lupa menutup ----------
print("\nbulan depan penjualan 18000. Laporan menampilkan: ditutup 18000, lupa ditutup %d" % (18000 + 21000))`
  },
  output: `== Laba rugi (ribu) ==
penjualan bersih 19208 | beban pokok 12180 | laba kotor 7028 | laba bersih 4528
== Perubahan ekuitas ==
50000 + 4528 - 1500 = 53028

== Jurnal penutup ==
Penjualan    -> Ikhtisar   21000
Retur        -> Ikhtisar    1400
Potongan     -> Ikhtisar     392
Beban pokok  -> Ikhtisar   12180
Beban angkut -> Ikhtisar     500
Beban sewa   -> Ikhtisar    2000
Ikhtisar     -> Modal       4528
Prive        -> Modal       1500

== Neraca saldo setelah penutupan ==
Kas            44208        
Modal                  53028
Sewa dimuka     8000        
Persediaan      8820        
Utang                   8000
akun nominal kosong semua: True | modal cocok: True | seimbang: True

bulan depan penjualan 18000. Laporan menampilkan: ditutup 18000, lupa ditutup 39000`,
  proyek: [
    {
      nama: 'Tombol "tutup buku" yang menakutkan (percobaan untuk catatan ini)',
      isi: `Sebelum menulis halaman ini, aku mengira tutup buku berarti menghapus transaksi. Ternyata tidak ada yang dihapus. Yang terjadi hanya **satu jurnal lagi**, dan semua catatan lama tetap ada.

Itu pelajaran perancangan yang bagus: di aplikasi keuangan, periode yang sudah ditutup sebaiknya **dikunci**, bukan dihapus. Kalau ada kesalahan, dibetulkan dengan jurnal baru di periode sekarang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menutup akun kas, piutang, atau utang.',
      kenapa: 'Uang dan utangmu tidak hilang hanya karena tahun berganti.',
      benar: 'Tutup hanya akun nominal dan prive.'
    },
    {
      salah: 'Memasukkan ongkos kirim ke pembeli ke harga persediaan.',
      kenapa: 'Barangnya sudah dijual. Ongkos itu beban penjualan.',
      benar: 'Angkut masuk menambah persediaan, angkut keluar menjadi beban.'
    },
    {
      salah: 'Menghitung potongan 2% dari nilai sebelum retur.',
      kenapa: 'Pembeli mendapat potongan untuk barang yang ia kembalikan.',
      benar: 'Kurangi returnya dulu.'
    }
  ],
  analogi: `Lomba lari tahunan di kampung.

Setiap tahun stopwatch **dinolkan**. Kalau tidak, pemenang tahun ini harus mengalahkan catatan dua tahun yang dijumlahkan. Tetapi nama juara tetap ditulis di papan kehormatan, yang tidak pernah dihapus. **Stopwatch** adalah pendapatan dan beban. **Papan kehormatan** adalah modal.`,
  latihan: [
    'Tulis empat jurnal penutup: pendapatan 80, beban 55, prive 10.',
    'Pembelian 500, retur 40, syarat 3/10. Berapa yang dibayar pada hari ke-9?',
    'Hitung beban pokok periodik: awal 30, pembelian bersih 200, akhir 45.',
    'Rancang tabel basis data yang mencegah transaksi masuk ke periode yang sudah ditutup.'
  ],
  kunci: [
    {
      petunjuk: 'Kosongkan pendapatan dan beban ke ikhtisar laba rugi. Selisihnya masuk modal. Prive langsung ke modal.',
      jawab: `| No | Debit | Kredit |
|---|---|---|
| 1 | pendapatan 80 | ikhtisar laba rugi 80 |
| 2 | ikhtisar laba rugi 55 | beban 55 |
| 3 | ikhtisar laba rugi 25 | modal 25 |
| 4 | modal 10 | prive 10 |

**Diperiksa:**

- Ikhtisar: 80 − 55 − 25 = 0
- Modal bertambah 25 − 10 = **15**

**Prive tidak lewat ikhtisar,** karena mengambil uang bukan beban usaha. Kalau kamu memasukkannya, labanya terlihat 15, bukan 25.

**Kalau usahanya rugi,** jurnal ketiga terbalik: debit modal, kredit ikhtisar.`
    },
    {
      petunjuk: 'Kurangi returnya dulu, baru hitung potongannya. Hari ke-9 masih di dalam batas 10 hari.',
      jawab: `- Pembelian bersih: 500 − 40 = 460
- Potongan 3%: 460 × 0,03 = 13,8
- **Yang dibayar: 446,2**

**Potongannya dari 460, bukan dari 500.** Barang yang dikembalikan tidak dibeli, jadi tidak ada potongan untuknya.

| Dibayar hari ke- | Jumlah |
|---|---|
| 9 | 446,2 |
| 10 | 446,2 |
| 11 sampai jatuh tempo | 460 |

**Seberapa berharga potongan itu?** Kalau jatuh temponya 30 hari, menunda dari hari ke-10 ke hari ke-30 "menghemat" uang selama 20 hari dengan ongkos 13,8 / 446,2 = 3,1%. Setahun itu lebih dari 50%. Meminjam uang untuk membayar di hari ke-10 hampir selalu lebih murah.`
    },
    {
      petunjuk: 'Persediaan awal + pembelian bersih − persediaan akhir.',
      jawab: `30 + 200 − 45 = **185**

**Cara membacanya:** ada 230 barang yang bisa dijual. Di gudang tersisa 45. Berarti 185 sudah keluar.

**"Keluar" tidak selalu berarti terjual.** Yang rusak, dicuri, atau salah hitung ikut masuk ke angka 185. Itulah kelemahan cara periodik.

**Coba salah hitung persediaan akhirnya:** kalau ditulis 55, beban pokoknya menjadi 175, dan labanya naik 10 tanpa menjual apa pun. Karena itu hitungan akhir tahun dilakukan berdua: satu menghitung, satu mencatat.

**Kalau punya sistem kasir,** bandingkan 185 dengan jumlah beban pokok menurut kasir. Selisihnya adalah barang yang hilang.`
    },
    {
      petunjuk: 'Kunci harus ada di basis data, bukan hanya di tombol aplikasi. Pakai pemicu yang memeriksa tanggalnya.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None); db.executescript("""CREATE TABLE periode(kode TEXT PRIMARY KEY, ditutup_pada TEXT, oleh TEXT);
CREATE TABLE jurnal(id INTEGER PRIMARY KEY, tanggal TEXT NOT NULL, akun TEXT, nilai INT, koreksi_untuk INT REFERENCES jurnal);
CREATE TRIGGER t1 BEFORE INSERT ON jurnal WHEN NOT EXISTS(SELECT 1 FROM periode WHERE kode = substr(NEW.tanggal, 1, 7) AND ditutup_pada IS NULL) BEGIN SELECT RAISE(ABORT, 'periode ditutup atau belum dibuka'); END;
CREATE TRIGGER t2 BEFORE UPDATE ON jurnal BEGIN SELECT RAISE(ABORT, 'jurnal tidak boleh diubah, buat koreksi'); END;
CREATE TRIGGER t3 BEFORE DELETE ON jurnal BEGIN SELECT RAISE(ABORT, 'jurnal tidak boleh dihapus'); END;
CREATE TRIGGER t4 BEFORE UPDATE ON periode WHEN OLD.ditutup_pada IS NOT NULL BEGIN SELECT RAISE(ABORT, 'periode tidak bisa dibuka lagi'); END;
INSERT INTO periode VALUES('2027-02', NULL, NULL), ('2027-03', NULL, NULL); INSERT INTO jurnal VALUES(1, '2027-02-20', 'sewa', 800, NULL); UPDATE periode SET ditutup_pada = '2027-03-05', oleh = 'bendahara' WHERE kode = '2027-02';""")
for ket, q in (("masuk ke Februari", "INSERT INTO jurnal VALUES(2,'2027-02-27','sabun',90,NULL)"), ("ubah jurnal lama", "UPDATE jurnal SET nilai = 700 WHERE id = 1"), ("pindahkan tanggal", "UPDATE jurnal SET tanggal = '2027-03-01' WHERE id = 1"), ("hapus", "DELETE FROM jurnal WHERE id = 1"), ("buka lagi Februari", "UPDATE periode SET ditutup_pada = NULL WHERE kode = '2027-02'"), ("salah ketik tahun", "INSERT INTO jurnal VALUES(3,'2072-03-06','sabun',90,NULL)"), ("koreksi di Maret", "INSERT INTO jurnal VALUES(4,'2027-03-06','sewa',-100,1)")):
    try: db.execute(q); h = "diterima"
    except sqlite3.IntegrityError as e: h = f"ditolak: {e}"
    print(f"{ket:<20} {h}")`,
      keluaran: `masuk ke Februari    ditolak: periode ditutup atau belum dibuka
ubah jurnal lama     ditolak: jurnal tidak boleh diubah, buat koreksi
pindahkan tanggal    ditolak: jurnal tidak boleh diubah, buat koreksi
hapus                ditolak: jurnal tidak boleh dihapus
buka lagi Februari   ditolak: periode tidak bisa dibuka lagi
salah ketik tahun    ditolak: periode ditutup atau belum dibuka
koreksi di Maret     diterima`,
      catatan: `**Februari yang salah dibetulkan di Maret,** dengan baris baru yang menunjuk ke jurnal lamanya. Laporan Februari yang sudah dibagikan tidak berubah diam-diam.

**Bonusnya:** tanggal yang salah ketik (2072) juga ditolak, karena periodenya belum pernah dibuka.

**Kalau memang harus membuka kembali,** buat jalur khusus yang butuh dua orang dan mencatat alasannya. Jangan menghapus pemicunya "sebentar saja".`
    }
  ]
});
