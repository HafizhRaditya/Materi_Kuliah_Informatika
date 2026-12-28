/* ============================================================
   text-mining.js — materi Text Mining
   (IF21A11, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Manning, Raghavan & Schütze, Introduction to Information
       Retrieval
     - Jurafsky & Martin, Speech and Language Processing
     - Blei, Ng & Jordan (2003), Latent Dirichlet Allocation
     - Griffiths & Steyvers (2004), Gibbs sampling untuk LDA
     - Mihalcea & Tarau (2004), TextRank
     - Adriani dkk. (2007), stemming bahasa Indonesia

   Gambaran umum NLP, transformer, dan LLM sudah dibahas di
   Kecerdasan Buatan; Naive Bayes dasar di Data Mining.

   Semua contoh ditulis dengan Python murni, dan isi `output`
   disalin dari hasil eksekusinya. Sebagian besar "Dari
   Proyekku" mengukur teks situs catatan ini sendiri: judul,
   ringkasan, fungsi, konsep, dan analogi dari 299 topik yang
   ada sebelum tiga mata kuliah pilihan terbaru ditambahkan.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - N-gram, Kelas Kata & Menilai Teks (BLEU, ROUGE)
   ============================================================ */

TOPICS.push({
  id: 'teks-praproses',
  judul: 'Praproses Teks Bahasa Indonesia',
  kategori: 'teks',
  tag: ['tokenisasi', 'stopword', 'stemming', 'praproses', 'imbuhan', 'kosakata', 'normalisasi'],
  ringkas: 'Praproses mengubah tulisan bebas menjadi daftar kata yang seragam; setiap tahapnya membuang sesuatu, jadi harus dipilih menurut tujuannya.',

  fungsi: `**Menyeragamkan teks supaya kata yang sama dihitung sebagai kata yang sama.**

Terpakai di:

- **Mesin pencari** — "mengirim" menemukan "pengiriman"
- **Analisis ulasan** — menghitung kata yang paling sering dikeluhkan
- **Klasifikasi dokumen** — mengurangi banyaknya fitur
- **Pembersihan data** — teks dari chat, formulir, dan media sosial`,

  feynman: {
    inti: `Kamu menghitung isi keranjang cucian. Ada "kaus kaki biru", "Kaus Kaki Biru!", dan "kaus-kaki biru". Buatmu itu tiga kaus kaki yang sama. Buat komputer, itu **tiga benda berbeda**, karena hurufnya tidak persis sama.

Praproses adalah merapikan sebelum menghitung: kecilkan semua huruf, buang tanda baca, buang kata yang ada di mana-mana seperti "yang" dan "di", lalu kembalikan kata berimbuhan ke bentuk dasarnya.

Tetapi merapikan juga bisa **merusak**. Kalau "tidak" ikut dibuang, "tidak sesuai" menjadi "sesuai". Kalau awalan dipotong tanpa kamus, "beruang" si binatang menjadi "uang".`,
    istilah: [
      { awam: 'memotong kalimat menjadi kata', teknis: 'tokenisasi' },
      { awam: 'mengecilkan semua huruf', teknis: 'case folding' },
      { awam: 'kata yang ada di mana-mana', teknis: 'stopword' },
      { awam: 'mengembalikan ke kata dasar', teknis: 'stemming' },
      { awam: 'semua jenis kata yang dikenal', teknis: 'kosakata (vocabulary)' }
    ],
    uji: [
      'Kenapa "tidak" berbahaya kalau dibuang?',
      'Kenapa stemming bahasa Indonesia memerlukan kamus?',
      'Kapan praproses sebaiknya dilewati?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun praproses yang cocok untuk tugasnya dan memeriksa apa yang dibuangnya.',
    alat: ['Python dengan modul re', 'Sastrawi untuk stemming bahasa Indonesia', 'Contoh teks sebenarnya'],
    langkah: [
      { judul: 'Baca 50 contoh dengan mata',
        isi: `Catat singkatan, emoji, angka, dan campuran bahasa. Aturan yang baik lahir dari contoh nyata.` },
      { judul: 'Tentukan apa itu satu kata',
        isi: `Putuskan perlakuan untuk angka, harga, "kupu-kupu", dan tagar. Tulis keputusannya.` },
      { judul: 'Buat daftar kata umum sendiri',
        isi: `Mulai dari kata yang paling sering, lalu **sisakan** kata ingkar seperti tidak, bukan, dan belum.` },
      { judul: 'Coba stemming, lalu periksa',
        isi: `Cetak kelompok kata yang bergabung. Kalau ada yang aneh, tambahkan ke kamus.` },
      { judul: 'Ukur pengaruhnya',
        isi: `Bandingkan hasil akhir dengan dan tanpa setiap tahap. Tahap yang tidak membantu dibuang.` }
    ],
    cek: [
      'Kata ingkar tidak ikut dibuang',
      'Urutan tahapnya sama untuk data latih dan data baru',
      'Kelompok hasil stemming sudah diperiksa mata',
      'Teks aslinya tetap disimpan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — apa yang dibuang di setiap tahap',

  konsep: `
**Tahap yang lazim**

1. **Case folding** — "Barang" dan "barang" menjadi sama
2. **Tokenisasi** — memotong menjadi satuan
3. **Normalisasi** — "bgt" menjadi "banget", "gk" menjadi "tidak"
4. **Penyaringan kata umum**
5. **Stemming**

**Imbuhan bahasa Indonesia**

Satu kata dasar bisa menerima awalan, sisipan, akhiran, dan gabungannya. Yang menyulitkan adalah **peluluhan**: huruf pertama kata dasar hilang.

- me + tulis → me**n**ulis (t luluh)
- me + kirim → me**ng**irim (k luluh)
- me + pesan → me**m**esan (p luluh)
- me + sapu → me**ny**apu (s luluh)

Jadi dari "mengirim", pemotong harus mencoba "irim" **dan** "kirim", lalu memeriksa kamus mana yang ada. Algoritma Nazief-Adriani, yang dipakai pustaka Sastrawi, bekerja dengan gagasan ini.

**Dua jenis kesalahan**

- **Terlalu banyak memotong** — "beruang" menjadi "uang"
- **Terlalu sedikit memotong** — "pengiriman" dan "kirim" tetap terpisah

**Kapan tidak dipakai**

Model bahasa modern memakai tokenisasi **subkata** dan belajar dari teks aslinya. Membuang kata umum atau imbuhan sebelum masuk ke sana biasanya merugikan. Praproses klasik cocok untuk metode yang **menghitung kata**, seperti TF-IDF dan Naive Bayes.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for c in calon:                      # kata tanpa akhiran
    if c in KAMUS:
        return c
    for a, luluh in AWALAN:          # ("meng", "k"), ("men", "t")
        if c.startswith(a):
            sisa = c[len(a):]
            for h in (sisa, luluh + sisa):   # "irim", lalu "kirim"
                if h in KAMUS:
                    return h`,
      penjelasan: `
**Bagian 2**: jenis katanya turun dari 25 menjadi 19 setelah kata umum dibuang, lalu 14 setelah stemming. Sekarang "kirim" terhitung 4 kali, padahal semula terpecah menjadi "pengirimannya", "pengiriman", "kirimnya", dan "dikirim".

**Bagian 3**: "berlari" tetap "berlari" karena "lari" tidak ada di kamus kecil ini. Kamus yang kurang lengkap membuat stemmer **diam**, dan itu lebih aman daripada salah potong.

**Bagian 4**: tanpa kamus, "sekolah" menjadi "kolah" dan "kecewa" menjadi "cewa".

**Bagian 5**: "barang tidak sesuai pesanan" berubah menjadi "barang sesuai pesanan". Keluhan berubah menjadi pujian.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Praproses teks Indonesia: tokenisasi, kata
# umum, dan stemming dengan kamus.
# ============================================
import re
from collections import Counter

ulasan = [
    "Pengirimannya CEPAT banget!! barangnya sesuai, makasih kak :)",
    "Barang tidak sesuai pesanan. Pengiriman lambat, kecewa...",
    "Kirimnya cepat, tapi barang yang dikirim rusak",
    "Harga Rp25.000 & kualitas oke, akan memesan lagi",
]
UMUM = set("yang dan di ke dari ini itu akan tapi lagi kak"
           " banget nya".split())
KAMUS = set("kirim cepat barang sesuai pesan lambat kecewa rusak harga"
            " kualitas oke tidak makasih makan ajar tulis baca urut"
            " sekolah beruang ruang uang jual beli main tari".split())

# awalan -> huruf yang mungkin luluh
AWALAN = [("meng", "k"), ("meny", "s"), ("mem", "p"), ("men", "t"),
          ("me", ""), ("peng", "k"), ("peny", "s"), ("pem", "p"),
          ("pen", "t"), ("pe", ""), ("ber", ""), ("ter", ""),
          ("di", ""), ("ke", ""), ("se", "")]


def token(s):
    return re.findall(r"rp[\d.]+|[a-z]+", s.lower())


def dasar(k):
    """Cari kata dasar; tiap calon harus ada di kamus."""
    if k in KAMUS:
        return k
    calon = [k]
    for a in ("lah", "kah", "nya", "ku", "mu"):
        if k.endswith(a):
            calon.append(k[:-len(a)])
    for c in calon[:]:
        for a in ("kan", "an", "i"):
            if c.endswith(a):
                calon.append(c[:-len(a)])
    for c in calon:
        if c in KAMUS:
            return c
        for a, luluh in AWALAN:
            if c.startswith(a):
                sisa = c[len(a):]
                for h in (sisa, luluh + sisa):
                    if h in KAMUS:
                        return h
    return k


print("1) Satu ulasan, tahap demi tahap")
t = token(ulasan[0])
print("  token   :", t)
t = [k for k in t if k not in UMUM]
print("  disaring:", t)
print("  dasar   :", [dasar(k) for k in t])

print("\n2) Ukuran kosakata dari 4 ulasan")
semua = [k for u in ulasan for k in token(u)]
saring = [k for k in semua if k not in UMUM]
akar = [dasar(k) for k in saring]
for n, d in (("token mentah", semua), ("tanpa kata umum", saring),
             ("kata dasar", akar)):
    print(f"  {n:<16}: {len(d):2} token, {len(set(d)):2} jenis")
print("  terbanyak:", Counter(akar).most_common(3))

print("\n3) Kata yang menguji aturannya")
for k in ("menulis", "mengirimkan", "penyesuaian", "beruang",
          "terurut", "sekolah", "makanan", "berlari"):
    print(f"  {k:<12} -> {dasar(k)}")


def kasar(k):
    for a, _ in AWALAN:
        if k.startswith(a) and len(k) - len(a) >= 3:
            return k[len(a):]
    return k


print("\n4) Memotong awalan tanpa kamus")
print("  ", {k: kasar(k) for k in ("sekolah", "beruang", "menulis",
                                   "kecewa")})
print("\n5) Membuang 'tidak' membalik makna")
print("  ", [k for k in token(ulasan[1])
             if k not in UMUM | {"tidak"}][:3])`
  },

  output: `1) Satu ulasan, tahap demi tahap
  token   : ['pengirimannya', 'cepat', 'banget', 'barangnya', 'sesuai', 'makasih', 'kak']
  disaring: ['pengirimannya', 'cepat', 'barangnya', 'sesuai', 'makasih']
  dasar   : ['kirim', 'cepat', 'barang', 'sesuai', 'makasih']

2) Ukuran kosakata dari 4 ulasan
  token mentah    : 28 token, 25 jenis
  tanpa kata umum : 22 token, 19 jenis
  kata dasar      : 22 token, 14 jenis
  terbanyak: [('kirim', 4), ('barang', 3), ('cepat', 2)]

3) Kata yang menguji aturannya
  menulis      -> tulis
  mengirimkan  -> kirim
  penyesuaian  -> sesuai
  beruang      -> beruang
  terurut      -> urut
  sekolah      -> sekolah
  makanan      -> makan
  berlari      -> berlari

4) Memotong awalan tanpa kamus
   {'sekolah': 'kolah', 'beruang': 'uang', 'menulis': 'ulis', 'kecewa': 'cewa'}

5) Membuang 'tidak' membalik makna
   ['barang', 'sesuai', 'pesanan']`,

  proyek: [
    {
      nama: 'Isi situs ini: 213.922 kata, dan stemming yang tidak menolong',
      isi: `Teks dari 299 topik di situs ini kuhitung sendiri:

| Ukuran | Nilai |
|---|---|
| seluruh kata | 213.922 |
| jenis kata | 11.393 |
| jenis yang muncul sekali saja | 3.741 (33%) |
| bagian 10 kata tersering | 15,3% |
| bagian 100 kata tersering | 38,7% |

Kata tersering adalah "yang" (8.748 kali), disusul "dan", "di", "tidak", dan "satu". Polanya dikenal sebagai **hukum Zipf**: sedikit kata sangat sering, dan sangat banyak kata hampir tidak pernah.

Lalu kucoba pemotong imbuhan sederhana **tanpa kamus**. Jenis katanya turun ke 7.207, dan "mengurutkan", "pengurutan", serta "terurut" bersatu menjadi "urut". Tetapi "sekolah" menjadi "seko", "mengirim" menjadi "irim", dan "menurut" ikut masuk ke kelompok "urut".

Saat dipakai untuk menebak mata kuliah sebuah topik, ketepatannya malah turun dari 75,9% ke 73,2%. Kosakata yang lebih kecil tidak otomatis lebih baik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuang kata "tidak" bersama kata umum lainnya.',
      kenapa: 'Maknanya terbalik.',
      benar: 'Sisakan kata ingkar, atau gabungkan dengan kata sesudahnya.'
    },
    {
      salah: 'Memotong imbuhan tanpa kamus.',
      kenapa: '"Beruang" menjadi "uang" dan "sekolah" menjadi "kolah".',
      benar: 'Pakai stemmer berkamus seperti Sastrawi.'
    },
    {
      salah: 'Praproses data baru berbeda dari data latih.',
      kenapa: 'Kata yang sama menjadi token yang berbeda, sehingga model tidak mengenalinya.',
      benar: 'Bungkus semua tahap dalam satu fungsi, lalu pakai di kedua tempat.'
    },
    {
      salah: 'Menjalankan semua tahap karena ada di buku.',
      kenapa: 'Sebagian tahap merugikan tugas tertentu.',
      benar: 'Ukur hasil akhirnya dengan dan tanpa tiap tahap.'
    }
  ],

  analogi: `Bayangkan **menyiapkan sayur** sebelum memasak.

Kamu mencuci, membuang bagian yang keras, lalu memotong seukuran. Untuk sup, batang yang keras dibuang. Untuk kaldu, batang itu justru yang memberi rasa.

Tidak ada cara menyiapkan yang benar untuk semua masakan. Yang keliru adalah memotong dengan cara yang sama tanpa tahu mau dimasak apa.`,

  latihan: [
    'Tokenisasi "Harga Rp1.500.000,- (nego) utk 2 kursi & meja-meja". Tentukan aturanmu dan jelaskan alasannya.',
    'Tambahkan aturan supaya "memperbaiki" menjadi "baik". Kata lain apa yang ikut berubah?',
    'Buat daftar 10 singkatan chat beserta bentuk bakunya, lalu pasang sebelum tahap tokenisasi.',
    'Kata umum apa yang justru penting untuk membedakan gaya tulisan dua orang?'
  ],
  kunci: [
    {
      petunjuk: 'Tentukan dulu untuk setiap bagian yang aneh: satu token, dipecah, atau dibuang? Harga, singkatan, dan kata ulang.',
      jawab: `| Bagian | Keputusan | Alasan |
|---|---|---|
| \`Rp1.500.000,-\` | satu token \`rp1500000\` | kalau dipecah, harganya menjadi 1, 500, dan 000 |
| \`(nego)\` | \`nego\` | tanda kurungnya tidak berarti, katanya berarti |
| \`utk\` | \`untuk\` | dinormalkan, supaya terhitung sama |
| \`2\` | tetap | jumlah barang berguna |
| \`&\` | \`dan\` | nanti dibuang sebagai kata umum |
| \`meja-meja\` | \`meja\` | kata ulang; bentuk dasarnya yang dihitung |`,
      bahasa: 'python',
      kode: `import re
NORMAL = {"utk": "untuk", "&": "dan"}
def token(s):
    h = []
    for k in re.findall(r"rp\\s?[\\d.]+|[a-z]+-[a-z]+|[a-z]+|\\d+|&", s.lower()):
        if k.startswith("rp"): k = "rp" + re.sub(r"\\D", "", k)
        elif "-" in k and k.split("-")[0] == k.split("-")[1]: k = k.split("-")[0]
        h.append(NORMAL.get(k, k))
    return h
print(token("Harga Rp1.500.000,- (nego) utk 2 kursi & meja-meja"))
print(token("sayur-mayur, warna-warni, kupu-kupu"))`,
      keluaran: `['harga', 'rp1500000', 'nego', 'untuk', '2', 'kursi', 'dan', 'meja']
['sayur-mayur', 'warna-warni', 'kupu']`,
      catatan: `**Urutan polanya penting.** Pola harga harus dicoba lebih dulu daripada pola huruf. Kalau tidak, "Rp" sudah terambil sendiri.

**Baris kedua menunjukkan batasnya:** "sayur-mayur" dan "warna-warni" dibiarkan utuh karena kedua bagiannya berbeda. "Kupu-kupu" menjadi "kupu", padahal kata dasarnya memang "kupu-kupu". Pengecualian seperti itu perlu kamus.`
    },
    {
      petunjuk: 'Awalan "memper-" tidak ada di daftarnya. Setelah ditambahkan, kata apa saja yang dimulai dengan "memper"?',
      bahasa: 'python',
      kode: `KAMUS = set("baik kaya cepat besar tajam sulit kara perban percaya pergok perkara".split())
LAMA = [("meng", "k"), ("mem", "p"), ("me", "")]
def dasar(k, awalan):
    calon = [k] + [k[:-len(a)] for a in ("kan", "an", "i") if k.endswith(a)]
    for a, luluh in awalan:                               # awalan terpanjang dicoba lebih dulu
        for c in calon:
            if c.startswith(a):
                for h in (c[len(a):], luluh + c[len(a):]):
                    if h in KAMUS: return h
    return k
BARU = [("memper", ""), ("diper", "")] + LAMA
print("kata             sebelum          sesudah")
for k in ("memperbaiki", "diperbaiki", "memperkaya", "mempercepat", "mempersulit", "memperkarakan", "memperban", "mempercayai", "memergoki"): print(f"{k:<16} {dasar(k, LAMA):<16} {dasar(k, BARU)}")`,
      keluaran: `kata             sebelum          sesudah
memperbaiki      memperbaiki      baik
diperbaiki       diperbaiki       baik
memperkaya       memperkaya       kaya
mempercepat      mempercepat      cepat
mempersulit      mempersulit      sulit
memperkarakan    perkara          kara
memperban        perban           perban
mempercayai      percaya          percaya
memergoki        pergok           pergok`,
      catatan: `**Yang ikut berubah menjadi benar:** memperkaya, mempercepat, mempersulit.

**Yang menjadi rusak: "memperkarakan".** Tadinya benar, "perkara". Sekarang menjadi "kara", kata yang dipakai di "sebatang kara". Aturan baru yang memperbaiki satu kata bisa merusak kata lain yang sudah benar.

**"Mempercayai" dan "memperban" selamat** karena "cayai" dan "ban" tidak ada di kamus ini. Begitu "ban" ditambahkan, misalnya untuk toko onderdil, "memperban" berubah menjadi "ban".

**Pelajarannya:** setiap aturan baru perlu diuji pada **semua** kata yang terkena, bukan hanya pada kata yang ingin diperbaiki. Sastrawi mengatasinya dengan daftar pengecualian dan aturan urutan yang panjang.`
    },
    {
      petunjuk: 'Kerjakan sebagai penggantian per kata. Hati-hati dengan singkatan yang artinya lebih dari satu.',
      jawab: `| Singkatan | Baku | Singkatan | Baku |
|---|---|---|---|
| gk, ga, gak | tidak | yg | yang |
| bgt | banget | dgn | dengan |
| udh, dah | sudah | krn | karena |
| blm | belum | tp | tapi |
| brp | berapa | sm | sama |`,
      bahasa: 'python',
      kode: `import re
BAKU = dict(gk="tidak", ga="tidak", gak="tidak", bgt="banget", udh="sudah", dah="sudah", blm="belum", brp="berapa", yg="yang", dgn="dengan", krn="karena", tp="tapi", sm="sama")
def normal(s):
    s = re.sub(r"([a-z])\\1{2,}", r"\\1", s.lower())        # baguuus -> bagus
    return re.sub(r"[a-z]+", lambda m: BAKU.get(m[0], m[0]), s)
for s in ("Barangnya baguuuus bgt tp blm smpe", "gk jadi beli krn mahal", "Udah brp lama dah?"): print(f"{s:<38} -> {normal(s)}")`,
      keluaran: `Barangnya baguuuus bgt tp blm smpe     -> barangnya bagus banget tapi belum smpe
gk jadi beli krn mahal                 -> tidak jadi beli karena mahal
Udah brp lama dah?                     -> udah berapa lama sudah?`,
      catatan: `**Dipasang sebelum tokenisasi** supaya tahap berikutnya hanya melihat bentuk bakunya. "gk" yang menjadi "tidak" sangat penting untuk analisis sentimen.

**"smpe" dan "Udah" lolos,** karena tidak ada di daftar. Daftar seperti ini tidak pernah selesai. Tambahkan dari kata tak dikenal yang **paling sering** muncul di datamu, bukan dari ingatan.

**Yang ambigu:** "bs" bisa berarti "bisa" atau "bekas". "dah" di akhir kalimat hanya penegas, atau malah "selamat tinggal", dan di baris ketiga terlihat akibatnya. Jangan masukkan yang seperti itu, kecuali konteksnya diperiksa.`
    },
    {
      petunjuk: 'Kata umum dipakai tanpa sadar. Itulah sebabnya kata itu sulit dipalsukan.',
      jawab: `**Kata tugas:** "yang", "dan", "tetapi" atau "namun", "karena" atau "sebab", "sangat" atau "sekali", "itu", "pun", "sih", "kok".

**Kenapa justru itu:** kata isi mengikuti **topiknya**. Dua orang yang sama-sama menulis tentang sepak bola akan memakai "gol". Tetapi pilihan antara "namun" dan "tapi", atau seberapa sering memakai "yang", adalah kebiasaan orangnya.`,
      bahasa: 'python',
      kode: `import re
from collections import Counter
A = "Pertandingan itu berat, namun tim kami menang. Pelatih puas, namun ia tetap waspada. Resep ini mudah, namun butuh waktu."
B = "Timnya menang sih, tapi capek banget. Pelatihnya seneng, tapi masih takut. Resepnya gampang kok, tapi lama."
TUGAS = "namun tapi itu ini ia sih kok banget".split()
def profil(t): k = re.findall(r"[a-z]+", t.lower()); c = Counter(k); return [round(100 * c[w] / len(k), 1) for w in TUGAS]
print("per 100 kata:", TUGAS); print("penulis A   :", profil(A)); print("penulis B   :", profil(B))
baru = "Harga naik, namun penjualan ini tetap baik."
jarak = lambda p, q: sum(abs(a - b) for a, b in zip(p, q))
print("tulisan baru lebih dekat ke", min("AB", key=lambda n: jarak(profil(baru), profil({"A": A, "B": B}[n]))))`,
      keluaran: `per 100 kata: ['namun', 'tapi', 'itu', 'ini', 'ia', 'sih', 'kok', 'banget']
penulis A   : [15.8, 0.0, 5.3, 5.3, 5.3, 0.0, 0.0, 0.0]
penulis B   : [0.0, 18.8, 0.0, 0.0, 0.0, 6.2, 6.2, 6.2]
tulisan baru lebih dekat ke A`,
      catatan: `Kedua orang ini menulis tentang hal yang sama. Yang membedakannya hanya kata tugasnya.

**Jadi membuang kata umum tidak selalu benar.** Untuk mencari topik, buang. Untuk mengenali penulis, pertahankan. Untuk sentimen, pertahankan setidaknya "tidak", "bukan", dan "tapi".

**Contoh sejarahnya:** penulis beberapa makalah *Federalist Papers* yang diperdebatkan ditelusuri pada tahun 1964 lewat kata seperti "upon" dan "while".`
    }
  ]
});

TOPICS.push({
  id: 'teks-pencarian',
  judul: 'Temu Balik Informasi: TF-IDF & BM25',
  kategori: 'teks',
  tag: ['TF-IDF', 'BM25', 'indeks terbalik', 'kosinus', 'pencarian', 'presisi', 'relevansi'],
  ringkas: 'Mesin pencari memberi bobot besar pada kata yang jarang, mencari lewat indeks terbalik, dan mengurutkan dokumen menurut kecocokannya; mutunya diukur dari letak hasil yang relevan.',

  fungsi: `**Menemukan dokumen yang paling cocok dengan sebuah pertanyaan, dan mengurutkannya.**

Terpakai di:

- **Kotak pencarian** — situs, toko, dan arsip
- **Dokumen serupa** — "artikel terkait"
- **Bahan untuk LLM** — mengambil potongan yang relevan sebelum menjawab (RAG)
- **Deteksi kemiripan** — tugas atau judul yang mirip`,

  feynman: {
    inti: `Kamu bertanya kepada penjaga perpustakaan, "Ada buku tentang **cara merawat kaktus**?"

Kata "tentang" ada di hampir semua buku, jadi tidak menolong. Kata "cara" juga. Tetapi "kaktus" hanya ada di tiga buku, dan **satu kata itu** hampir langsung menentukan jawabannya. Makin jarang sebuah kata, makin besar bobotnya. Itulah inti TF-IDF.

Penjaganya juga tidak membaca semua buku setiap kali ditanya. Ia punya **daftar di halaman belakang**: "kaktus → buku 12, 48, 301". Daftar itu disusun sekali, lalu dipakai ribuan kali.`,
    istilah: [
      { awam: 'seberapa sering kata muncul di dokumen', teknis: 'TF (term frequency)' },
      { awam: 'makin jarang di koleksi, makin berbobot', teknis: 'IDF (inverse document frequency)' },
      { awam: 'daftar kata menuju dokumennya', teknis: 'indeks terbalik' },
      { awam: 'sudut antara dua daftar bobot', teknis: 'kemiripan kosinus' },
      { awam: 'tambahan kata yang sama makin kecil pengaruhnya', teknis: 'kejenuhan pada BM25' }
    ],
    uji: [
      'Kenapa kata yang ada di semua dokumen berbobot nol?',
      'Kenapa kosinus dipakai, dan bukan selisih jarak biasa?',
      'Apa yang tidak bisa dipahami oleh TF-IDF?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat pencarian berperingkat dan mengukur mutunya.',
    alat: ['Python', 'SQLite FTS5 atau Elasticsearch untuk pekerjaan nyata', 'Daftar pertanyaan dengan jawaban yang benar'],
    langkah: [
      { judul: 'Bangun indeksnya',
        isi: `Untuk setiap kata, simpan dokumen dan jumlah kemunculannya. Lakukan sekali saat dokumen disimpan.` },
      { judul: 'Hitung IDF',
        isi: `log(N / banyak dokumen yang memuat kata). Hitung ulang secara berkala kalau koleksinya bertambah.` },
      { judul: 'Beri skor hanya pada kandidat',
        isi: `Lewat indeks, cukup dokumen yang memuat kata kueri yang dihitung.` },
      { judul: 'Pakai BM25 sebagai awal',
        isi: `Dengan k₁ sekitar 1,2–2 dan b sekitar 0,75. Setelan ini jarang perlu diubah.` },
      { judul: 'Kumpulkan pertanyaan uji',
        isi: `Sedikitnya 20 pertanyaan nyata dan dokumen yang seharusnya muncul. Tanpa itu, perbaikan hanyalah perasaan.` }
    ],
    cek: [
      'Kueri melewati praproses yang sama dengan dokumen',
      'Ada penanganan kalau tidak ada hasil',
      'Mutu diukur dengan pertanyaan uji',
      'Dokumen panjang tidak selalu menang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa kata yang jarang lebih berharga',

  konsep: `
**Indeks terbalik**

Dokumen biasa memetakan dokumen ke kata. Indeks ini membaliknya: kata ke daftar dokumen. Pencarian tidak perlu menyentuh dokumen yang tidak memuat satu pun kata kueri.

**TF-IDF**

**bobot = tf × log(N / df)**

- tf besar: kata itu penting di dokumen ini
- df kecil: kata itu membedakan dokumen ini dari yang lain

Ada beberapa ragam rumusnya, misalnya memakai 1 + log(tf). Karena itu skor dari dua pustaka jarang sama.

**Kemiripan kosinus**

Setiap dokumen menjadi vektor. Yang dibandingkan adalah **arahnya**, sehingga dokumen panjang dan pendek dengan isi serupa tetap dianggap mirip.

**BM25**

Perbaikan yang menjadi standar:

- **Jenuh** — kemunculan ke-20 hampir tidak menambah skor
- **Panjang dokumen** — dokumen panjang diberi potongan, diatur oleh b

**Mengukur mutu**

- **P@k** — bagian yang relevan di k hasil teratas
- **Recall@k** — bagian dari semua yang relevan yang sudah muncul
- **AP / MAP** — memberi nilai lebih kalau yang relevan berada di atas
- **nDCG** — kalau relevansinya bertingkat

**Batasnya**

Semua ini mencocokkan **kata**, tidak maknanya. "Notebook" tidak menemukan "laptop". Penyelesaiannya: daftar sinonim, atau pencarian vektor (lihat Vektor Kata). Banyak sistem menggabungkan keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`idf = {k: math.log(N / len(p)) for k, p in indeks.items()}

# BM25 untuk satu kata k di dokumen d
w = math.log((N - n + 0.5) / (n + 0.5) + 1)
skor[d] += w * f * (k1 + 1) / (
    f + k1 * (1 - b + b * len(tok[d]) / rata))`,
      penjelasan: `
**Bagian 2**: "laptop" ada di 4 dari 6 dokumen, jadi bobotnya 0,41. "Kipas" hanya ada di satu dokumen, bobotnya 1,79.

**Bagian 3**: kalau hanya menghitung kata yang cocok, D3 (resep ayam panas) dan D5 (laptop murah) seri. TF-IDF menempatkan D3 di atas D5 karena "panas" lebih jarang daripada "laptop". Keduanya tidak relevan, jadi urutannya memang tidak penting di sini.

**Bagian 4**: "notebook overheat" tidak menemukan apa pun, padahal D1 dan D4 persis membahasnya.

**Bagian 5**: kedua metode menaruh D4 dan D1 di dua tempat teratas, sehingga P@2 dan AP-nya 1,00. Enam dokumen terlalu sedikit untuk membedakan keduanya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mesin pencari kecil: indeks terbalik, TF-IDF,
# kemiripan kosinus, dan BM25.
# ============================================
import math
import re
from collections import Counter, defaultdict

dok = {
    "D1": "cara mengatasi laptop panas saat main game",
    "D2": "laptop murah untuk mahasiswa informatika",
    "D3": "resep ayam panas pedas untuk makan malam",
    "D4": "membersihkan kipas laptop supaya laptop tidak panas",
    "D5": "game ringan untuk laptop murah",
    "D6": "cara memasak ayam goreng",
}
tok = {d: re.findall(r"[a-z]+", t) for d, t in dok.items()}
N = len(dok)

indeks = defaultdict(dict)
for d, t in tok.items():
    for k, f in Counter(t).items():
        indeks[k][d] = f
print("1) Indeks terbalik")
for k in ("laptop", "panas", "kipas"):
    print(f"  {k:<7}-> {indeks[k]}")

idf = {k: math.log(N / len(p)) for k, p in indeks.items()}
print("\n2) IDF: makin jarang, makin berbobot")
print("  ", {k: round(idf[k], 2) for k in
             ("laptop", "untuk", "panas", "kipas")})


def vektor(t):
    v = {k: f * idf[k] for k, f in Counter(t).items() if k in idf}
    z = math.sqrt(sum(x * x for x in v.values())) or 1
    return {k: x / z for k, x in v.items()}


V = {d: vektor(t) for d, t in tok.items()}


def kosinus(q):
    skor, a = defaultdict(float), vektor(q)
    for k, x in a.items():
        for d in indeks[k]:
            skor[d] += x * V[d][k]
    return sorted(skor.items(), key=lambda s: -s[1])


rata = sum(map(len, tok.values())) / N


def bm25(q, k1=1.5, b=0.75):
    skor = defaultdict(float)
    for k in q:
        n = len(indeks.get(k, {}))
        w = math.log((N - n + 0.5) / (n + 0.5) + 1)
        for d, f in indeks.get(k, {}).items():
            skor[d] += w * f * (k1 + 1) / (
                f + k1 * (1 - b + b * len(tok[d]) / rata))
    return sorted(skor.items(), key=lambda s: -s[1])


print("\n3) Kueri: 'laptop panas'")
q = ["laptop", "panas"]
print("  hitung kata cocok:", sorted(((sum(k in tok[d] for k in q), d)
      for d in dok), reverse=True)[:4])
print("  kosinus TF-IDF   :", [(d, round(s, 2)) for d, s in
                               kosinus(q)[:4]])
print("  BM25             :", [(d, round(s, 2)) for d, s in
                               bm25(q)[:4]])

print("\n4) Yang tidak bisa dilakukan TF-IDF")
print("  kueri 'notebook overheat':", kosinus(["notebook", "overheat"]))

print("\n5) Menilai hasil: relevan = D1 dan D4")
relevan = {"D1", "D4"}
for nama, f in (("kosinus", kosinus), ("BM25", bm25)):
    h = [d for d, _ in f(q)]
    p2 = len(relevan & set(h[:2])) / 2
    ap = sum(len(relevan & set(h[:i + 1])) / (i + 1)
             for i, d in enumerate(h) if d in relevan) / 2
    print(f"  {nama:<8}: urutan {h}, P@2 = {p2:.2f}, AP = {ap:.2f}")`
  },

  output: `1) Indeks terbalik
  laptop -> {'D1': 1, 'D2': 1, 'D4': 2, 'D5': 1}
  panas  -> {'D1': 1, 'D3': 1, 'D4': 1}
  kipas  -> {'D4': 1}

2) IDF: makin jarang, makin berbobot
   {'laptop': 0.41, 'untuk': 0.69, 'panas': 0.69, 'kipas': 1.79}

3) Kueri: 'laptop panas'
  hitung kata cocok: [(2, 'D4'), (2, 'D1'), (1, 'D5'), (1, 'D3')]
  kosinus TF-IDF   : [('D4', 0.27), ('D1', 0.23), ('D3', 0.15), ('D5', 0.08)]
  BM25             : [('D4', 1.23), ('D1', 1.04), ('D3', 0.64), ('D2', 0.47)]

4) Yang tidak bisa dilakukan TF-IDF
  kueri 'notebook overheat': []

5) Menilai hasil: relevan = D1 dan D4
  kosinus : urutan ['D4', 'D1', 'D3', 'D5', 'D2'], P@2 = 1.00, AP = 1.00
  BM25    : urutan ['D4', 'D1', 'D3', 'D2', 'D5'], P@2 = 1.00, AP = 1.00`,

  proyek: [
    {
      nama: 'Kotak pencarian situs ini: dari 5 menjadi 63 jawaban tepat',
      isi: `Semula, pencarian di situs ini hanya memeriksa apakah **seluruh** ketikanmu muncul persis di teks topik. Untuk satu istilah itu cukup, tetapi untuk pertanyaan tidak. Kubandingkan dengan TF-IDF pada teks yang sama (judul, ringkasan, fungsi, konsep, dan analogi):

| Pertanyaan | Cocok persis | Teratas menurut TF-IDF |
|---|---|---|
| kenapa program macet saling menunggu kunci | 0 topik | Deadlock |
| cara menyimpan kata sandi dengan aman | 0 topik | Keamanan (PTI), lalu Fungsi Hash |
| menghitung peluang spam | 0 topik | Peluang, lalu Klasifikasi |
| jaringan lambat di jam sibuk | 0 topik | Diagnosis Kinerja |

Karena itu pencariannya diperbaiki. Pencocokan persis tetap dipakai, tetapi kalau hasilnya kurang dari tiga, topik lain diurutkan dengan **BM25**. Kata di judul diberi bobot lebih besar, imbuhan dipotong dengan kosakata situs sebagai kamusnya, dan salah ketik dicarikan kata terdekat. Semuanya berjalan di peramban, tanpa server.

Hasilnya diukur dengan 70 pertanyaan yang jawabannya ditentukan lebih dulu:

| Cara | Topik yang tepat ditemukan |
|---|---|
| cocok persis | 5 dari 70 |
| BM25, urutan pertama | 49 dari 70 |
| BM25, tiga teratas | 63 dari 70 |

Dari 70 itu, 25 pertanyaan baru ditulis **setelah** bobotnya disetel, dan 21 di antaranya tepat. Yang masih meleset memperlihatkan batas metode ini: "persamaan dengan tiga variabel" mengarah ke topik Variabel di Algoritma, padahal yang dimaksud sistem persamaan linear. Katanya cocok, maknanya tidak.`
    },
    {
      nama: 'Menemukan topik kembar di situs ini',
      isi: `Dengan kemiripan kosinus, kucari pasangan topik yang paling mirip tetapi berada di mata kuliah berbeda:

- **0,40** — Klasifikasi Sistem Informasi (SI) dan Jenis Sistem Informasi (PTI)
- **0,38** — Sorting lanjutan dan Sorting
- **0,34** — Teori Bilangan (Matematika Diskrit) dan Kunci Publik (Kriptografi)
- **0,34** — Black-box (UKPL) dan Pengujian (RPL)

Pasangan ketiga paling menarik: dua mata kuliah yang tampak jauh ternyata membahas **aritmetika modular** yang sama. Untuk 65,9% topik, tetangga terdekatnya berada di mata kuliah yang sama. Sisanya menunjukkan jembatan antarmata kuliah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencari dengan mencocokkan seluruh kalimat.',
      kenapa: 'Pengguna jarang mengetik persis seperti di dokumen.',
      benar: 'Pecah menjadi kata, beri bobot, lalu urutkan.'
    },
    {
      salah: 'Menghitung skor semua dokumen untuk setiap kueri.',
      kenapa: 'Waktunya tumbuh dengan ukuran koleksi.',
      benar: 'Pakai indeks terbalik, dan nilai kandidatnya saja.'
    },
    {
      salah: 'Menilai mutu pencarian dengan mencoba dua kueri.',
      kenapa: 'Kamu cenderung mencoba yang sudah kamu tahu berhasil.',
      benar: 'Kumpulkan pertanyaan nyata beserta jawabannya, lalu hitung P@k.'
    },
    {
      salah: 'Menganggap skor kosinus 0,3 sebagai "30% mirip".',
      kenapa: 'Nilainya bergantung pada rumus dan koleksinya.',
      benar: 'Pakai untuk mengurutkan. Tentukan ambang dari contoh yang sudah diperiksa.'
    }
  ],

  analogi: `Bayangkan **mencari orang di stasiun** dari ciri-cirinya.

"Dia memakai sepatu" tidak menolong, semua orang memakai sepatu. "Dia membawa kandang burung" langsung mempersempit ke satu orang. IDF adalah ukuran seberapa besar sebuah ciri mempersempit pencarian.

Dan menyebut "kandang burung" dua puluh kali tidak membuatnya dua puluh kali lebih yakin. Itulah kejenuhan pada BM25.`,

  latihan: [
    'Koleksi berisi 1.000 dokumen. Hitung IDF (logaritma natural) untuk kata yang ada di 1, 10, 500, dan 1.000 dokumen.',
    'Hasil pencarian: relevan, tidak, relevan, tidak, tidak, dengan total 3 dokumen relevan. Hitung P@5, Recall@5, dan AP.',
    'Tambahkan kamus sinonim ke program supaya "notebook" menemukan "laptop".',
    'Rancang pencarian yang tahan salah ketik, misalnya "lapotp".'
  ],
  kunci: [
    {
      petunjuk: 'IDF = ln(1.000 / banyak dokumen yang memuatnya).',
      jawab: `| Ada di | IDF |
|---|---|
| 1 dokumen | ln 1.000 = **6,91** |
| 10 dokumen | ln 100 = **4,61** |
| 500 dokumen | ln 2 = **0,69** |
| 1.000 dokumen | ln 1 = **0** |

**Kata yang ada di semua dokumen bernilai nol.** Ia tidak membantu memilih apa pun. Karena itu "yang" dan "di" hilang sendiri tanpa perlu daftar kata umum.

**Setiap dokumen 10 kali lebih jarang, IDF-nya bertambah 2,3.** Penambahannya tetap, bukan berlipat. Tanpa logaritma, kata yang muncul di satu dokumen akan 500 kali lebih berat daripada kata yang muncul di separuhnya.`
    },
    {
      petunjuk: 'P@5 dibagi 5. Recall@5 dibagi 3. AP merata-ratakan presisi di setiap tempat yang relevan ditemukan.',
      jawab: `- **P@5** = 2 / 5 = **0,40**
- **Recall@5** = 2 / 3 = **0,67**
- **AP** = (1/1 + 2/3 + 0) / 3 = 1,667 / 3 = **0,56**`,
      bahasa: 'python',
      kode: `def ap(hasil, total):
    benar = jumlah = 0
    for i, r in enumerate(hasil, 1):
        if r: benar += 1; jumlah += benar / i
    return jumlah / total
for h in ([1, 0, 1, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1]): print(h, "P@5 = 0.40, AP =", round(ap(h, 3), 2))`,
      keluaran: `[1, 0, 1, 0, 0] P@5 = 0.40, AP = 0.56
[1, 1, 0, 0, 0] P@5 = 0.40, AP = 0.67
[0, 0, 0, 1, 1] P@5 = 0.40, AP = 0.22`,
      catatan: `**Kenapa dibagi 3, bukan 2:** dokumen ketiga yang tidak ditemukan ikut dihitung sebagai nol. Kalau dibagi 2, mesin yang hanya menampilkan satu hasil benar akan mendapat nilai sempurna.

**Ketiga urutan itu P@5-nya sama.** Hanya AP yang membedakan "yang benar ada di atas" dari "yang benar ada di bawah".`
    },
    {
      petunjuk: 'Ada dua tempat untuk memasangnya: saat mengindeks, atau saat mencari.',
      bahasa: 'python',
      kode: `import math, re
from collections import Counter
dok = {"D1": "cara mengatasi laptop panas saat main game", "D2": "laptop murah untuk mahasiswa informatika", "D3": "resep ayam panas pedas untuk makan malam", "D4": "membersihkan kipas laptop supaya laptop tidak panas", "D5": "game ringan untuk laptop murah", "D6": "cara memasak ayam goreng"}
SINONIM = {"notebook": ["laptop"], "overheat": ["panas"], "gim": ["game"]}
tok = {d: re.findall(r"[a-z]+", t) for d, t in dok.items()}; idf = {k: math.log(6 / sum(k in t for t in tok.values())) for t in tok.values() for k in t}
def vektor(b): v = {k: f * idf[k] for k, f in b.items() if k in idf}; z = math.sqrt(sum(x * x for x in v.values())) or 1; return {k: x / z for k, x in v.items()}
V = {d: vektor(Counter(t)) for d, t in tok.items()}
def cari(q, sinonim=True):
    b = Counter()
    for k in q.split():
        b[k] += 1
        for s in SINONIM.get(k, []) if sinonim else []: b[s] += .8        # sinonim sedikit lebih ringan
    a = vektor(b); h = {d: sum(x * v.get(k, 0) for k, x in a.items()) for d, v in V.items()}
    return [(d, round(s, 2)) for d, s in sorted(h.items(), key=lambda t: -t[1]) if s > 0][:3]
for q in ("notebook overheat", "notebook murah", "laptop panas"): print(f"{q:<18} tanpa {cari(q, False)} | dengan {cari(q)}")`,
      keluaran: `notebook overheat  tanpa [] | dengan [('D4', 0.27), ('D1', 0.23), ('D3', 0.15)]
notebook murah     tanpa [('D5', 0.44), ('D2', 0.38)] | dengan [('D5', 0.47), ('D2', 0.41), ('D4', 0.06)]
laptop panas       tanpa [('D4', 0.27), ('D1', 0.23), ('D3', 0.15)] | dengan [('D4', 0.27), ('D1', 0.23), ('D3', 0.15)]`,
      catatan: `**Dipasang di kuerinya, bukan di indeksnya.** Kamusnya bisa diubah kapan saja tanpa mengindeks ulang semua dokumen.

**Diberi bobot 0,8** supaya dokumen yang memuat kata aslinya tetap menang kalau ada.

**Bahayanya: sinonim yang bergantung pada konteks.** Kalau "panas" dianggap sama dengan "pedas", resep ayam akan muncul di pencarian laptop. Mulai dari yang pasti, lalu tambahkan dari kueri yang **tidak menghasilkan apa-apa**.`
    },
    {
      petunjuk: 'Pecah kata menjadi potongan tiga huruf. Berapa potongan "lapotp" yang sama dengan "laptop"? Lalu periksa dengan jarak edit.',
      jawab: `**Dua langkah:**

1. **Saring cepat** dengan potongan dua huruf: kata mana yang banyak potongannya sama?
2. **Urutkan** calonnya dengan jarak edit yang menghitung **tukar huruf** sebagai satu kesalahan`,
      bahasa: 'python',
      kode: `from collections import Counter
KATA = Counter({"laptop": 40, "lapor": 12, "lampu": 25, "lap": 9, "panas": 30, "kipas": 14, "game": 22, "murah": 35})
def potong(k): k = "_" + k + "_"; return {k[i:i + 2] for i in range(len(k) - 1)}
def jarak(a, b):
    D = [[i + j if i * j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]: D[i][j] = min(D[i][j], D[i - 2][j - 2] + 1)
    return D[-1][-1]
def perbaiki(k):
    if k in KATA: return k, []
    calon = [w for w in KATA if len(potong(k) & potong(w)) >= 2]
    h = sorted((jarak(k, w), -KATA[w], w) for w in calon); return (h[0][2] if h and h[0][0] <= 1 + (len(k) > 5) else None), [(w, d) for d, _, w in h[:3]]
for k in ("lapotp", "laptop", "murh", "kpas", "xyzzy"): print(f"{k:<7} -> {perbaiki(k)}")`,
      keluaran: `lapotp  -> ('laptop', [('laptop', 1), ('lapor', 2), ('lap', 3)])
laptop  -> ('laptop', [])
murh    -> ('murah', [('murah', 1)])
kpas    -> ('kipas', [('kipas', 1), ('panas', 3)])
xyzzy   -> (None, [])`,
      catatan: `**Kalau jaraknya seri, pilih yang lebih sering dicari.** Itu tebakan yang paling mungkin benar.

**Batas jaraknya mengikuti panjang kata.** Satu kesalahan untuk kata pendek, dua untuk kata panjang. Kalau tidak, "lap" akan cocok dengan apa saja.

**Tampilkan, jangan diam-diam diganti:** "Menampilkan hasil untuk **laptop**. Cari **lapotp** saja?" Siapa tahu itu memang nama merek.`
    }
  ]
});

TOPICS.push({
  id: 'teks-sentimen',
  judul: 'Klasifikasi Teks & Analisis Sentimen',
  kategori: 'teks',
  tag: ['sentimen', 'naive bayes', 'multinomial', 'laplace', 'bigram', 'negasi', 'klasifikasi teks'],
  ringkas: 'Naive Bayes multinomial mengklasifikasikan teks dari hitungan kata per kelas; penghalusan mencegah peluang nol, dan penanganan negasi menentukan apakah "tidak bagus" dibaca sebagai keluhan.',

  fungsi: `**Menggolongkan tulisan ke dalam kelas: positif atau negatif, spam atau bukan, topik apa.**

Terpakai di:

- **Ulasan produk** — memisahkan keluhan dari pujian
- **Tiket bantuan** — meneruskan ke bagian yang tepat
- **Penyaring spam**
- **Pengelompokan berita atau dokumen**`,

  feynman: {
    inti: `Kamu menemukan secarik surat tanpa nama. Isinya banyak menyebut "Bu Guru", "PR", dan "istirahat". Kamu menebak penulisnya anak sekolah. Tidak ada satu kata pun yang membuktikan, tetapi **setiap kata menambah sedikit petunjuk**.

Naive Bayes bekerja seperti itu. Dari contoh yang sudah diberi label, ia menghitung kata mana yang lebih sering di ulasan baik dan mana di ulasan buruk. Untuk ulasan baru, semua petunjuk dijumlahkan.

Kelemahannya, ia membaca seperti melihat **isi kantong kata**, tanpa urutan. "Tidak bagus" terlihat sebagai "tidak" dan "bagus", dua petunjuk yang terpisah. Karena itu keduanya perlu diikat menjadi satu kata: "tidak_bagus".`,
    istilah: [
      { awam: 'kata tanpa urutan', teknis: 'bag of words' },
      { awam: 'hitungan kata per kelas', teknis: 'Naive Bayes multinomial' },
      { awam: 'menambah satu ke setiap hitungan', teknis: 'penghalusan Laplace' },
      { awam: 'dua kata yang diikat menjadi satu', teknis: 'bigram' },
      { awam: 'mengatakan kebalikan dari maksudnya', teknis: 'sarkasme' }
    ],
    uji: [
      'Kenapa kata yang belum pernah muncul bisa merusak seluruh hitungan?',
      'Kenapa yang dijumlahkan logaritmanya, dan bukan mengalikan peluangnya?',
      'Kenapa akurasi pada data latih menyesatkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat pengklasifikasi teks dasar dan menilai kesalahannya dengan jujur.',
    alat: ['Python', 'scikit-learn untuk pekerjaan nyata', 'Ratusan contoh berlabel'],
    langkah: [
      { judul: 'Tulis pedoman label',
        isi: `Tentukan perlakuan untuk ulasan campuran. Minta dua orang melabeli 50 contoh yang sama, lalu bandingkan.` },
      { judul: 'Buat patokan',
        isi: `TF-IDF atau hitungan kata dengan Naive Bayes atau regresi logistik. Ini cepat dan sering sudah cukup baik.` },
      { judul: 'Tangani negasi',
        isi: `Ikat "tidak", "bukan", dan "belum" dengan kata sesudahnya, atau pakai bigram.` },
      { judul: 'Baca kesalahannya',
        isi: `Ambil 30 tebakan yang salah, lalu kelompokkan sebabnya: sarkasme, salah ketik, atau labelnya sendiri keliru.` },
      { judul: 'Baru coba model besar',
        isi: `Bandingkan dengan patokan pada data uji yang sama. Hitung juga biayanya.` }
    ],
    cek: [
      'Pedoman label tertulis',
      'Penghalusan dipakai',
      'Ada patokan kelas terbanyak',
      'Contoh yang salah tebak sudah dibaca'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — menjumlahkan petunjuk dari setiap kata',

  konsep: `
**Naive Bayes multinomial**

Untuk setiap kelas c:

**skor(c) = log P(c) + Σ log P(kata | c)**

Kelas dengan skor tertinggi menang. Memakai logaritma mencegah hasil perkalian ratusan peluang kecil dibulatkan komputer menjadi nol (**underflow**).

**Penghalusan**

**P(kata | c) = (hitungan + α) / (total kata di c + α × ukuran kosakata)**

Dengan α = 0, satu kata yang belum pernah muncul di sebuah kelas membuat skornya minus tak hingga, apa pun bukti lainnya.

**Kenapa tetap berguna walau "naif"**

Kata-kata jelas tidak saling bebas. Akibatnya **peluangnya** terlalu yakin, tetapi **urutan** kelasnya sering tetap benar.

**Negasi**

Cara sederhana: gabungkan kata ingkar dengan kata sesudahnya. Bigram menangkap lebih banyak, tetapi kosakatanya meledak dan datanya menjadi jarang.

**Pendekatan lain**

- **Kamus sentimen** — jumlahkan nilai kata; tidak perlu data latih, tetapi kaku
- **Regresi logistik atau SVM linear** dengan TF-IDF — patokan yang kuat
- **Model bahasa terlatih** seperti IndoBERT — memahami konteks, lebih mahal

**Menilai**

Pakai presisi, recall, dan F1 per kelas, lalu bandingkan dengan patokan. Penjelasannya ada di Regresi Logistik (Machine Learning).
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`h[y] = math.log(n[y] / sum(n.values()))          # P(kelas)
for k in f(s):
    if k in V:                                   # abaikan kata asing
        h[y] += math.log((c[y][k] + alfa) / total)

# negasi: 'tidak bagus' -> 'tidak_bagus'
h.append("tidak_" + t[i + 1])`,
      penjelasan: `
**Bagian 2**: tanpa penghalusan, kata "murah" dan "ramah", yang belum pernah muncul di ulasan negatif, membuat skor negatifnya minus tak hingga. Penghalusan mengembalikan perbandingan yang wajar: −20,64 dan −18,89.

**Bagian 3**: per kata, ketiga contoh ditebak **terbalik**. Dengan negasi diikat, ketiganya benar. Ketiganya memang ada di data latih, jadi ini memperlihatkan caranya, bukan kemampuannya pada kalimat baru.

**Bagian 4** adalah ujian yang jujur, dan hasilnya buruk: 3 dari 14, lalu 7 dari 14. Melempar koin juga memberi sekitar 7. Hasil di bawah koin itu ada sebabnya: menyisihkan satu ulasan membuat kelasnya kurang satu, sehingga peluang awal selalu condong ke kelas lawannya. **Empat belas contoh memang tidak cukup** untuk belajar sentimen.

**Bagian 5**: sarkasme tidak punya kata yang bisa dihitung.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Analisis sentimen dengan Naive Bayes
# multinomial, penghalusan, dan bigram negasi.
# ============================================
import math
import re
from collections import Counter

DATA = [
    ("barang bagus pengiriman cepat", 1),
    ("kualitas bagus harga murah", 1),
    ("cepat sampai dan rapi", 1),
    ("puas dengan kualitas barang", 1),
    ("penjual ramah barang bagus", 1),
    ("tidak kecewa beli di sini", 1),
    ("tidak rusak dan tidak lambat", 1),
    ("barang rusak saya kecewa", 0),
    ("pengiriman lambat sekali", 0),
    ("kualitas jelek tidak puas", 0),
    ("tidak bagus dan mahal", 0),
    ("penjual lambat barang jelek", 0),
    ("tidak cepat tidak rapi", 0),
    ("kecewa barang tidak sesuai", 0),
]


def kata(s):
    return re.findall(r"[a-z]+", s)


def negasi(s):
    """'tidak bagus' menjadi satu token 'tidak_bagus'."""
    t, h, i = kata(s), [], 0
    while i < len(t):
        if t[i] == "tidak" and i + 1 < len(t):
            h.append("tidak_" + t[i + 1])
            i += 2
        else:
            h.append(t[i])
            i += 1
    return h


def latih(data, f):
    c = {0: Counter(), 1: Counter()}
    n = Counter(y for _, y in data)
    for s, y in data:
        c[y].update(f(s))
    return c, n, set(c[0]) | set(c[1])


def skor(m, s, f, alfa=1.0):
    c, n, V = m
    h = {}
    for y in (0, 1):
        total = sum(c[y].values()) + alfa * len(V)
        h[y] = math.log(n[y] / sum(n.values()))
        for k in f(s):
            if k in V:
                if c[y][k] + alfa == 0:
                    h[y] = -math.inf
                    break
                h[y] += math.log((c[y][k] + alfa) / total)
    return h


m = latih(DATA, kata)
print("1) Kata yang paling condong (log rasio)")
c, _, V = m
r = {k: math.log((c[1][k] + 1) / (sum(c[1].values()) + len(V)))
     - math.log((c[0][k] + 1) / (sum(c[0].values()) + len(V)))
     for k in V}
u = sorted(r, key=lambda k: (r[k], k))
print("  negatif:", [(k, round(r[k], 2)) for k in u[:3]])
print("  positif:", [(k, round(r[k], 2)) for k in u[-3:]])

print("\n2) Tanpa penghalusan, satu kata mematikan segalanya")
s = "barang bagus cepat murah ramah lambat"
for a in (0, 1):
    h = skor(m, s, kata, a)
    print(f"  alfa {a}: negatif {h[0]:7.2f}  positif {h[1]:7.2f}")

print("\n3) Kalimat dengan kata 'tidak'")
mn = latih(DATA, negasi)
for s in ("tidak bagus", "tidak kecewa", "tidak rusak"):
    h = []
    for model, f in ((m, kata), (mn, negasi)):
        z = skor(model, s, f)
        h.append("positif" if z[1] > z[0] else "negatif")
    print(f"  {s:<13}: per kata {h[0]}, dengan negasi {h[1]}")

print("\n4) Uji tinggalkan-satu pada 14 ulasan")
for nama, f in (("per kata", kata), ("dengan negasi", negasi)):
    b = 0
    for i, (s, y) in enumerate(DATA):
        z = skor(latih(DATA[:i] + DATA[i + 1:], f), s, f)
        b += (z[1] > z[0]) == y
    print(f"  {nama:<14}: {b} dari {len(DATA)} benar")
print("\n5) Sarkasme tetap lolos:")
z = skor(mn, "bagus sekali barang sampai setelah sebulan", negasi)
print("  'bagus sekali, barang sampai setelah sebulan' ->",
      "positif" if z[1] > z[0] else "negatif")`
  },

  output: `1) Kata yang paling condong (log rasio)
  negatif: [('jelek', -1.15), ('mahal', -0.75), ('saya', -0.75)]
  positif: [('ramah', 0.64), ('sampai', 0.64), ('sini', 0.64)]

2) Tanpa penghalusan, satu kata mematikan segalanya
  alfa 0: negatif    -inf  positif  -18.21
  alfa 1: negatif  -20.64  positif  -18.89

3) Kalimat dengan kata 'tidak'
  tidak bagus  : per kata positif, dengan negasi negatif
  tidak kecewa : per kata negatif, dengan negasi positif
  tidak rusak  : per kata negatif, dengan negasi positif

4) Uji tinggalkan-satu pada 14 ulasan
  per kata      : 3 dari 14 benar
  dengan negasi : 7 dari 14 benar

5) Sarkasme tetap lolos:
  'bagus sekali, barang sampai setelah sebulan' -> positif`,

  proyek: [
    {
      nama: 'Menebak mata kuliah dari isi topik situs ini',
      isi: `Data berlabelku yang paling rapi ternyata situs ini sendiri: 299 topik dengan 43 mata kuliah sebagai kelasnya. Kuuji dengan tinggalkan-satu: setiap topik ditebak dari 298 topik lainnya.

| Cara | Benar |
|---|---|
| selalu menebak kelas terbanyak | 4,7% |
| Naive Bayes dari judul saja | 16,7% |
| Naive Bayes dari isi teks | 75,9% |
| isi teks, tanpa kata yang ada di lebih dari separuh topik | 76,3% |

Menebak 1 dari 43 dengan benar tiga dari empat kali cukup mengejutkan untuk metode sesederhana ini. Judul saja terlalu pendek: kebanyakan katanya tidak muncul di judul lain.

Kesalahannya masuk akal. Yang paling sering: Pemrograman Web ditebak sebagai Pemrograman Web II (4 kali), PTI sebagai Sistem Informasi (3 kali), dan Struktur Data sebagai Algoritma (3 kali). Mata kuliah itu memang bertumpang tindih, jadi sebagian "kesalahan" sebenarnya menunjukkan **labelnya yang tidak tegas**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai Naive Bayes tanpa penghalusan.',
      kenapa: 'Satu kata baru membuat peluangnya nol.',
      benar: 'Pakai α antara 0,1 dan 1.'
    },
    {
      salah: 'Menguji dengan kalimat yang ada di data latih.',
      kenapa: 'Model hanya mengulang yang sudah dihafal.',
      benar: 'Sisihkan data uji, atau pakai validasi silang.'
    },
    {
      salah: 'Menghitung sentimen per kata dan mengabaikan "tidak".',
      kenapa: '"Tidak bagus" terbaca positif karena ada kata "bagus".',
      benar: 'Ikat negasi, pakai bigram, atau model yang membaca urutan.'
    },
    {
      salah: 'Menyimpulkan perasaan pelanggan dari ulasan saja.',
      kenapa: 'Yang menulis ulasan biasanya yang sangat puas atau sangat kecewa.',
      benar: 'Sebutkan bahwa hasilnya mewakili penulis ulasan.'
    }
  ],

  analogi: `Bayangkan **menebak isi kado** dengan mengguncangnya.

Bunyi gemerincing menambah dugaan mainan. Terasa ringan menambah dugaan baju. Tidak satu pun pasti, tetapi gabungannya mengarahkan tebakanmu.

Kalau suatu bunyi belum pernah kamu dengar, orang yang wajar berkata, "Hmm, aneh, tapi petunjuk lainnya tetap berlaku." Tanpa penghalusan, Naive Bayes malah berkata, "Mustahil!" dan membuang semua petunjuk lain.`,

  latihan: [
    'Kelas A berisi 10 kata, "murah" muncul 2 kali. Kosakatanya 20. Hitung P(murah | A) dengan α = 1.',
    'Kenapa "tidak terlalu mahal" tetap gagal dengan pengikatan satu kata? Usulkan perbaikannya.',
    'Tambahkan kelas ketiga, "netral". Bagian mana dari program yang perlu diubah?',
    'Dua pelabel sepakat pada 80 dari 100 ulasan. Apa artinya bagi akurasi tertinggi yang wajar?'
  ],
  kunci: [
    {
      petunjuk: '(hitungan + α) / (total kata di kelas + α × kosakata).',
      jawab: `P(murah | A) = (2 + 1) / (10 + 1 × 20) = 3 / 30 = **0,1**

**Tanpa penghalusan:** 2 / 10 = 0,2. Jadi penghalusan memotongnya menjadi separuh.

**Kata yang belum pernah muncul di A:** (0 + 1) / 30 = 0,033. Kecil, tetapi tidak nol.

**Kenapa potongannya sebesar itu:** hanya ada 10 kata nyata, tetapi ditambah 20 hitungan bayangan. Kalau kelasnya berisi 10.000 kata, tambahan 20 hampir tidak terasa. Untuk data kecil, coba α = 0,1 atau 0,5.`
    },
    {
      petunjuk: 'Pengikatan satu kata menghasilkan token apa? Kata mana yang sebenarnya diingkari?',
      jawab: `"tidak terlalu mahal" menjadi **\`tidak_terlalu\`** dan **\`mahal\`**. Kata "mahal" tetap berdiri sendiri, dan nilainya tetap negatif. Padahal kalimatnya memuji.

**Perbaikannya: lewati kata penguat, atau ikat sampai batas tertentu.**`,
      bahasa: 'python',
      kode: `import re
LEWATI = {"terlalu", "begitu", "sangat", "terlampau", "pernah", "akan"}; BATAS = {"tapi", "dan", "namun", "karena"}
def satu(s): return re.sub(r"\\b(tidak|bukan) (\\w+)", r"\\1_\\2", s).split()
def lewati(s):
    h, ingkar = [], False
    for k in re.findall(r"\\w+|[.,]", s):
        if k in ("tidak", "bukan", "kurang"): ingkar = True
        elif k in BATAS or k in ".,": ingkar = False; h += [k] if k not in ".," else []
        elif k in LEWATI and ingkar: h.append(k)
        else: h.append("tidak_" + k if ingkar else k); ingkar = False
    return h
for s in ("tidak terlalu mahal", "tidak begitu bagus tapi murah", "tidak akan pernah kecewa", "tidak hanya murah"): print(f"{s:<31} satu kata: {satu(s)}\\n{'':<31} lewati   : {lewati(s)}")`,
      keluaran: `tidak terlalu mahal             satu kata: ['tidak_terlalu', 'mahal']
                                lewati   : ['terlalu', 'tidak_mahal']
tidak begitu bagus tapi murah   satu kata: ['tidak_begitu', 'bagus', 'tapi', 'murah']
                                lewati   : ['begitu', 'tidak_bagus', 'tapi', 'murah']
tidak akan pernah kecewa        satu kata: ['tidak_akan', 'pernah', 'kecewa']
                                lewati   : ['akan', 'pernah', 'tidak_kecewa']
tidak hanya murah               satu kata: ['tidak_hanya', 'murah']
                                lewati   : ['tidak_hanya', 'murah']`,
      catatan: `**Baris terakhir masih salah kalau dibaca sebagai ingkaran:** "tidak hanya murah, tetapi juga bagus" adalah pujian. Untungnya di sini "murah" tidak ikut terikat, karena "hanya" tidak ada di daftar yang dilewati.

**Aturan buatan tangan selalu punya pengecualian berikutnya.** Kalau contohnya cukup banyak, bigram dan trigram bisa mempelajari sebagian polanya sendiri. Model bahasa terlatih menanganinya jauh lebih baik.`
    },
    {
      petunjuk: 'Cari semua tempat yang menulis angka 0 dan 1 secara langsung.',
      jawab: `**Empat bagian yang berubah:**

1. Data latihnya: tambah contoh berlabel netral
2. \`latih\`: \`{0: Counter(), 1: Counter()}\` dibuat dari label yang ada
3. \`skor\`: \`for y in (0, 1)\` menjadi \`for y in kelas\`
4. Keputusannya: \`z[1] > z[0]\` menjadi "ambil yang terbesar"

Rumusnya sendiri tidak berubah.`,
      bahasa: 'python',
      kode: `import math
from collections import Counter
DATA = [("barang bagus cepat", "positif"), ("puas kualitas bagus", "positif"), ("penjual ramah barang rapi", "positif"), ("barang rusak kecewa", "negatif"), ("pengiriman lambat jelek", "negatif"), ("jelek tidak puas", "negatif"), ("barang sudah sampai", "netral"), ("belum dicoba barang sampai kemarin", "netral"), ("warna hitam ukuran besar", "netral")]
def latih(data):
    c = {y: Counter() for _, y in data}; n = Counter(y for _, y in data)
    for s, y in data: c[y].update(s.split())
    return c, n, {k for h in c.values() for k in h}
def skor(m, s):
    c, n, V = m
    return {y: math.log(n[y] / sum(n.values())) + sum(math.log((c[y][k] + 1) / (sum(c[y].values()) + len(V))) for k in s.split() if k in V) for y in c}
m = latih(DATA)
for s in ("barang sampai", "bagus puas", "rusak jelek", "barang bagus sampai"): z = skor(m, s); print(f"{s:<22} -> {max(z, key=z.get):<8}", {y: round(v, 2) for y, v in z.items()})`,
      keluaran: `barang sampai          -> netral   {'positif': -6.99, 'negatif': -7.34, 'netral': -6.01}
bagus puas             -> positif  {'positif': -6.3, 'negatif': -7.34, 'netral': -8.21}
rusak jelek            -> negatif  {'positif': -8.09, 'negatif': -6.24, 'netral': -8.21}
barang bagus sampai    -> positif  {'positif': -9.39, 'negatif': -10.8, 'netral': -9.57}`,
      catatan: `**Bagian tersulitnya bukan programnya, melainkan labelnya.** Apakah "barang sampai" netral? Apakah "bagus sih, tapi mahal" netral atau campuran? Tulis aturan pelabelannya dulu, dengan contoh, sebelum mulai melabeli.

**Netral dan campuran itu dua hal yang berbeda.** Netral tidak berpendapat. Campuran punya dua pendapat.`
    },
    {
      petunjuk: 'Kalau dua manusia saja berbeda pada 20 ulasan, apa arti "jawaban yang benar" untuk ulasan itu?',
      jawab: `**Akurasi yang wajar paling tinggi sekitar 80–90%.** Model yang mendapat 95% terhadap label satu orang kemungkinan besar meniru kebiasaan orang itu, bukan memahami sentimennya.

**Kesepakatan 80% juga belum tentu baik.** Sebagian terjadi secara kebetulan. Ukurannya adalah kappa Cohen.`,
      bahasa: 'python',
      kode: `def kappa(pp, pn, np, nn):                                # pelabel 1 positif/negatif, lalu pelabel 2
    n = pp + pn + np + nn; po = (pp + nn) / n
    pe = ((pp + pn) * (pp + np) + (np + nn) * (pn + nn)) / n ** 2; return po, pe, (po - pe) / (1 - pe)
for nama, t in (("separuh positif", (40, 10, 10, 40)), ("90% positif", (80, 10, 10, 0))): print(f"{nama:<16}: sepakat {kappa(*t)[0]:.0%}, kebetulan {kappa(*t)[1]:.0%}, kappa {kappa(*t)[2]:.2f}")`,
      keluaran: `separuh positif : sepakat 80%, kebetulan 50%, kappa 0.60
90% positif     : sepakat 80%, kebetulan 82%, kappa -0.11`,
      catatan: `Kesepakatannya sama-sama 80%, tetapi yang kedua **lebih buruk daripada kebetulan**.

**Yang dilakukan dengan 20 ulasan itu:**

1. Baca bersama, lalu perbaiki aturan pelabelannya
2. Minta pelabel ketiga untuk yang masih berbeda
3. Yang tetap diperdebatkan, simpan sebagai kelompok "ambigu", dan laporkan akurasinya terpisah`
    }
  ]
});

TOPICS.push({
  id: 'teks-topik',
  judul: 'Pemodelan Topik (LDA)',
  kategori: 'teks',
  tag: ['LDA', 'pemodelan topik', 'gibbs sampling', 'koherensi', 'dirichlet', 'unsupervised', 'klaster dokumen'],
  ringkas: 'LDA menganggap setiap dokumen campuran beberapa topik dan setiap topik sebaran kata, lalu menemukan keduanya tanpa label; manusialah yang memberi nama topiknya.',

  fungsi: `**Mengetahui tema apa saja yang ada di ribuan dokumen tanpa membaca semuanya.**

Terpakai di:

- **Ulasan dan survei terbuka** — keluhan apa yang berulang
- **Arsip berita atau jurnal** — tema dari tahun ke tahun
- **Penjelajahan awal** — sebelum menentukan label
- **Rekomendasi** — artikel dengan campuran tema serupa`,

  feynman: {
    inti: `Di sebuah pesta, tamu berkumpul dalam beberapa lingkaran obrolan. Kamu datang terlambat dan tidak tahu temanya, tetapi kamu mendengar potongan kata: "gol", "wasit", "liga" dari satu sudut, dan "oven", "tepung" dari sudut lain. Kamu langsung bisa menebak temanya.

LDA melakukan itu untuk tulisan. Mula-mula ia membagikan kata ke topik **secara acak**. Lalu, satu per satu, setiap kata ditanya ulang: "Topik mana yang sering muncul di dokumenmu, **dan** topik mana yang biasa memakai kata ini?" Setelah ditanya berkali-kali, kata-kata yang sering bersama berkumpul sendiri.

Yang ia berikan hanyalah kumpulan kata. Nama "olahraga" atau "memasak" datang darimu.`,
    istilah: [
      { awam: 'kumpulan kata yang sering bersama', teknis: 'topik (sebaran atas kata)' },
      { awam: 'satu tulisan berisi beberapa tema', teknis: 'campuran topik per dokumen' },
      { awam: 'menanyai ulang setiap kata berkali-kali', teknis: 'Gibbs sampling' },
      { awam: 'kata teratasnya memang sering muncul bersama', teknis: 'koherensi' },
      { awam: 'kecenderungan memilih sedikit topik', teknis: 'parameter alfa' }
    ],
    uji: [
      'Apa beda LDA dengan K-Means pada dokumen?',
      'Kenapa "topik 0" di dua kali jalan bisa berbeda isinya?',
      'Kenapa hasil LDA harus dibaca manusia?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan LDA, memilih banyaknya topik, dan memeriksa apakah topiknya masuk akal.',
    alat: ['Python', 'gensim atau scikit-learn untuk pekerjaan nyata', 'Ratusan dokumen atau lebih'],
    langkah: [
      { judul: 'Saring kosakatanya',
        isi: `Buang kata yang ada di terlalu banyak dokumen dan yang hanya ada di beberapa. Tahap ini paling memengaruhi hasil.` },
      { judul: 'Mulai dengan K kecil',
        isi: `Coba 5, 10, dan 20 topik. Bandingkan koherensinya.` },
      { judul: 'Baca 10 kata teratas',
        isi: `Beri nama setiap topik. Kalau tidak bisa, topik itu campuran atau sampah.` },
      { judul: 'Baca dokumennya',
        isi: `Buka tiga dokumen dengan bagian terbesar untuk tiap topik. Nama yang kamu pilih harus cocok.` },
      { judul: 'Ulangi dengan benih lain',
        isi: `Topik yang muncul lagi bisa dipercaya. Yang hanya muncul sekali jangan dilaporkan sebagai temuan.` }
    ],
    cek: [
      'Kata umum sudah disaring',
      'Beberapa nilai K dibandingkan',
      'Setiap nama topik didukung contoh dokumen',
      'Hasil diulang dengan benih berbeda'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — menebak tema dari kata yang berkumpul',

  konsep: `
**Cerita di balik LDA**

LDA membayangkan setiap dokumen ditulis begini:

1. Pilih campuran topik untuk dokumen ini, misalnya 70% olahraga dan 30% bisnis.
2. Untuk setiap kata: pilih satu topik dari campuran itu, lalu pilih satu kata dari topik tersebut.

Tidak ada yang benar-benar menulis seperti itu. Tetapi dengan menganggapnya demikian, kita bisa **menghitung mundur**: dari kata yang terlihat, kira-kira topik apa yang menghasilkannya.

**Gibbs sampling**

Untuk satu kata, dengan semua kata lain dianggap tetap, peluang topik t sebanding dengan:

**(hitungan t di dokumen ini + α) × (hitungan kata ini di t + β) / (total kata di t + βV)**

Faktor pertama: dokumen cenderung konsisten. Faktor kedua: topik cenderung memakai kata yang sama.

- **α kecil** — setiap dokumen berisi sedikit topik
- **β kecil** — setiap topik memakai sedikit kata

**Beda dengan klasterisasi**

K-Means menaruh satu dokumen di **satu** kelompok. LDA memberi **campuran**. Untuk teks pendek seperti cuitan, LDA sering kesulitan karena terlalu sedikit kata per dokumen.

**Memilih banyaknya topik**

Koherensi mengukur apakah kata teratas sebuah topik memang sering muncul di dokumen yang sama. Ukuran ini membantu, tetapi keputusan akhirnya tetap pada kegunaannya.

**Alternatif**

NMF pada TF-IDF, atau mengelompokkan vektor kalimat lalu mencari kata khasnya (seperti BERTopic).
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# lepaskan kata ini, lalu hitung peluang tiap topik
p = [(nd[i][s] + alfa) * (nk[s][k] + beta)
     / (tot[s] + beta * len(V)) for s in range(K)]
t = r.choices(range(K), p)[0]        # undi, tidak ambil terbesar
z[i][j] = t
nd[i][t] += 1; nk[t][k] += 1; tot[t] += 1`,
      penjelasan: `
**Bagian 1**: sebelum belajar, setiap topik berisi campuran "resep", "tim", dan "program". Setelah 100 putaran, ketiganya terpisah sempurna menjadi komputer, olahraga, dan memasak, tanpa satu label pun. Data buatannya memang mudah: tidak ada kata yang dipakai dua tema.

**Bagian 2**: dokumen campuran dikenali sebagai campuran. Dokumen 5 terbaca 30% komputer dan 70% olahraga.

**Bagian 3**: koherensi terbaik di K = 3 (−0,08), sesuai dengan banyak tema sebenarnya. Pada K = 2, dua tema terpaksa bersatu dan nilainya jatuh ke −5,33.

**Bagian 4**: isinya sama untuk ketiga benih, tetapi **nomornya** berpindah. Jangan pernah menulis kode yang bergantung pada "topik 0".
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pemodelan topik: LDA dengan Gibbs sampling.
# Dokumen dibuat dari 3 tema, sebagian campuran.
# ============================================
import math
import random
from collections import Counter

TEMA = {
    "olahraga": "gol tim pemain liga pelatih stadion".split(),
    "masak": "resep bumbu goreng panci garam pedas".split(),
    "komputer": "kode server data program memori jaringan".split(),
}
acak = random.Random(3)
nama = list(TEMA)
dok, asal = [], []
for i in range(45):
    a = nama[i % 3]
    b = nama[(i + 1) % 3] if i % 5 == 0 else a       # campuran
    dok.append([acak.choice(TEMA[acak.choice((a, b))])
                for _ in range(20)])
    asal.append({a, b})
V = sorted({k for d in dok for k in d})


def lda(dok, K, putaran, benih, alfa=0.1, beta=0.05):
    r = random.Random(benih)
    z = [[r.randrange(K) for _ in d] for d in dok]
    nd = [Counter(a) for a in z]                  # dokumen-topik
    nk = [Counter() for _ in range(K)]            # topik-kata
    for d, a in zip(dok, z):
        for k, t in zip(d, a):
            nk[t][k] += 1
    tot = [sum(c.values()) for c in nk]
    for _ in range(putaran):
        for i, d in enumerate(dok):
            for j, k in enumerate(d):
                t = z[i][j]
                nd[i][t] -= 1
                nk[t][k] -= 1
                tot[t] -= 1
                p = [(nd[i][s] + alfa) * (nk[s][k] + beta)
                     / (tot[s] + beta * len(V)) for s in range(K)]
                t = r.choices(range(K), p)[0]
                z[i][j] = t
                nd[i][t] += 1
                nk[t][k] += 1
                tot[t] += 1
    return nd, nk


def koheren(nk, atas=5):
    """UMass: seberapa sering kata teratas muncul bersama."""
    isi = [set(d) for d in dok]
    h = []
    for c in nk:
        w = [k for k, _ in c.most_common(atas)]
        h.append(sum(math.log((sum(a in s and b in s for s in isi) + 1)
                 / sum(b in s for s in isi))
                 for i, a in enumerate(w) for b in w[:i]))
    return sum(h) / len(h)


print("1) Sebelum dan sesudah belajar (K = 3)")
for p in (0, 100):
    nd, nk = lda(dok, 3, p, 1)
    print(f"  setelah {p} putaran:")
    for t in range(3):
        print(f"    topik {t}:", " ".join(k for k, _ in
                                        nk[t].most_common(6)))

print("\n2) Isi tiga dokumen menurut model")
for i in (0, 1, 5):
    n = sum(nd[i].values())
    print(f"  dok {i} (asal {'+'.join(sorted(asal[i]))}):",
          {t: round(c / n, 2) for t, c in sorted(nd[i].items()) if c})

print("\n3) Memilih banyak topik dengan koherensi (mendekati 0"
      " lebih baik)")
for K in (2, 3, 4, 6):
    h = [koheren(lda(dok, K, 60, s)[1]) for s in range(3)]
    print(f"  K = {K}: {sum(h) / 3:6.2f}")

print("\n4) Nomor topik tidak punya arti: benih 1, 2, 3")
for s in (1, 2, 3):
    nk = lda(dok, 3, 60, s)[1]
    print(f"  benih {s}:", [nk[t].most_common(1)[0][0]
                           for t in range(3)])`
  },

  output: `1) Sebelum dan sesudah belajar (K = 3)
  setelah 0 putaran:
    topik 0: program pelatih tim jaringan pedas resep
    topik 1: goreng memori pemain gol pedas tim
    topik 2: resep pedas gol garam data tim
  setelah 100 putaran:
    topik 0: program jaringan memori data server kode
    topik 1: tim pelatih gol pemain liga stadion
    topik 2: pedas resep garam goreng panci bumbu

2) Isi tiga dokumen menurut model
  dok 0 (asal masak+olahraga): {1: 0.55, 2: 0.45}
  dok 1 (asal masak): {2: 1.0}
  dok 5 (asal komputer+olahraga): {0: 0.3, 1: 0.7}

3) Memilih banyak topik dengan koherensi (mendekati 0 lebih baik)
  K = 2:  -5.33
  K = 3:  -0.08
  K = 4:  -0.65
  K = 6:  -1.81

4) Nomor topik tidak punya arti: benih 1, 2, 3
  benih 1: ['program', 'tim', 'pedas']
  benih 2: ['tim', 'pedas', 'program']
  benih 3: ['program', 'pedas', 'tim']`,

  proyek: [
    {
      nama: 'Dua belas tema dari 299 topik situs ini',
      isi: `LDA kujalankan pada isi situs ini, dengan kata yang muncul di 4–60 topik saja (3.385 jenis, 73.796 kata), 12 topik, dan 400 putaran. Beberapa hasilnya:

| Kata teratas | Terutama berisi |
|---|---|
| hash, sandi, surat, token, alamat, tamu | Keamanan Informasi, Kriptografi, Forensik |
| proses, server, daya, menit, antrean, layanan | Infrastruktur TI, Kinerja, Sistem Operasi |
| bit, memori, gambar, cache, alamat, warna | Organisasi Komputer, Multimedia, Tertanam |
| biaya, persen, pelanggan, uang, bulan, risiko | E-Commerce, MPI, Sistem Informasi |
| manusia, mesin, gagasan, meski, ketiganya, menyusun | KB, IMK, Kewirausahaan |

Empat yang pertama mudah diberi nama. Yang terakhir **tidak**: isinya kata penghubung gaya tulisanku, bukan tema. Topik "sampah" seperti itu wajar dan harus diakui.

Dengan benih lain, tema keamanan muncul lagi dengan kata yang hampir sama, tetapi memori sekarang bergabung dengan server dan proses, terpisah dari gambar dan warna. Topik utama sebuah dokumen rata-rata hanya sekitar separuh isinya, jadi kebanyakan materi memang **campuran**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap topik sebagai kebenaran yang ditemukan.',
      kenapa: 'Hasilnya berubah dengan benih, K, dan penyaringan kata.',
      benar: 'Sebut sebagai alat bantu membaca, dan laporkan setelannya.'
    },
    {
      salah: 'Melewatkan penyaringan kata umum.',
      kenapa: 'Semua topik berisi "yang", "dan", serta "di".',
      benar: 'Buang kata yang ada di sebagian besar dokumen.'
    },
    {
      salah: 'Memberi nama topik dari satu kata teratas.',
      kenapa: 'Kata itu bisa menyesatkan.',
      benar: 'Baca 10 kata teratas dan beberapa dokumennya.'
    },
    {
      salah: 'Memakai LDA pada kalimat pendek.',
      kenapa: 'Lima kata tidak cukup untuk menebak campuran topik.',
      benar: 'Gabungkan teks per pengguna atau per hari, atau pakai vektor kalimat.'
    }
  ],

  analogi: `Bayangkan **membereskan kotak Lego campuran** tanpa gambar petunjuk.

Kamu tidak tahu ada set apa saja di dalamnya. Tetapi roda sering ditemukan bersama setir, dan pohon bersama pagar. Kamu memindahkan satu keping, melihat apakah tumpukannya makin masuk akal, lalu memindahkan yang lain.

Lama-lama terlihat ada "set mobil" dan "set taman". Tidak ada yang memberitahumu namanya. Dan satu bangunan bisa saja memakai keping dari dua set.`,

  latihan: [
    'Sebuah kata muncul 8 kali di topik A (total 100 kata) dan 1 kali di topik B (total 50). Dokumennya berisi 2 kata A dan 6 kata B. Dengan α = 0,1, β = 0,05, dan V = 18, topik mana yang lebih mungkin?',
    'Tambahkan kata "panas" ke tema masak dan komputer. Di topik mana kata itu berakhir?',
    'Ubah alfa menjadi 5. Bagaimana campuran topik setiap dokumen berubah?',
    'Rancang cara memeriksa apakah topik dari dua benih "sama", walau nomornya berbeda.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan dua faktor untuk setiap topik: seberapa sering topik itu di dokumennya, dan seberapa sering kata itu di topiknya.',
      jawab: `- **A:** (2 + 0,1) × (8 + 0,05) / (100 + 0,05 × 18) = 2,1 × 8,05 / 100,9 = **0,1675**
- **B:** (6 + 0,1) × (1 + 0,05) / (50 + 0,9) = 6,1 × 1,05 / 50,9 = **0,1258**

**Topik A lebih mungkin:** 0,1675 / (0,1675 + 0,1258) = **57%**`,
      bahasa: 'python',
      kode: `a = (2 + .1) * (8 + .05) / (100 + .05 * 18); b = (6 + .1) * (1 + .05) / (50 + .05 * 18)
print(f"A {a:.4f}, B {b:.4f}, peluang A = {a / (a + b):.0%}")
for n in (2, 1, 0): x = (n + .1) * 8.05 / 100.9; print(f"kalau dokumennya berisi {n} kata A: peluang A = {x / (x + b):.0%}")`,
      keluaran: `A 0.1675, B 0.1258, peluang A = 57%
kalau dokumennya berisi 2 kata A: peluang A = 57%
kalau dokumennya berisi 1 kata A: peluang A = 41%
kalau dokumennya berisi 0 kata A: peluang A = 6%`,
      catatan: `**Dua suara yang bertentangan:** katanya lebih cocok di A, dokumennya lebih condong ke B. Di sini katanya menang tipis.

**Gibbs tidak langsung memilih A.** Ia mengundi: 57% A, 43% B. Undian itulah yang membuatnya bisa keluar dari pembagian awal yang buruk.`
    },
    {
      petunjuk: 'Kata itu milik dua tema sekaligus. Apakah LDA harus memilih salah satu?',
      bahasa: 'python',
      kode: `import random
from collections import Counter
TEMA = {"olahraga": "gol tim pemain liga pelatih stadion".split(), "masak": "resep bumbu goreng panci garam pedas panas".split(), "komputer": "kode server data program memori jaringan panas".split()}
r = random.Random(3); nama = list(TEMA); dok = [[r.choice(TEMA[nama[i % 3]]) for _ in range(20)] for i in range(45)]; V = {k for d in dok for k in d}
def lda(dok, K, benih, putaran=100, alfa=.1, beta=.05):
    r = random.Random(benih); z = [[r.randrange(K) for _ in d] for d in dok]; nd = [Counter(a) for a in z]; nk = [Counter() for _ in range(K)]
    for d, a in zip(dok, z):
        for k, t in zip(d, a): nk[t][k] += 1
    tot = [sum(c.values()) for c in nk]
    for _ in range(putaran):
        for i, d in enumerate(dok):
            for j, k in enumerate(d):
                t = z[i][j]; nd[i][t] -= 1; nk[t][k] -= 1; tot[t] -= 1
                t = r.choices(range(K), [(nd[i][s] + alfa) * (nk[s][k] + beta) / (tot[s] + beta * len(V)) for s in range(K)])[0]
                z[i][j] = t; nd[i][t] += 1; nk[t][k] += 1; tot[t] += 1
    return z, nk
z, nk = lda(dok, 3, 1)
for t in range(3): print(f"topik {t}: {' '.join(sorted(k for k, n in nk[t].most_common(7) if n))} | 'panas' {nk[t]['panas']} kali")
for i, d in enumerate(dok):
    if i in (1, 2): print(f"dokumen {nama[i % 3]}: 'panas' diberi topik", sorted({t for k, t in zip(d, z[i]) if k == "panas"}))`,
      keluaran: `topik 0: data jaringan kode memori panas program server | 'panas' 45 kali
topik 1: gol liga pelatih pemain stadion tim | 'panas' 0 kali
topik 2: bumbu garam goreng panas panci pedas resep | 'panas' 46 kali
dokumen masak: 'panas' diberi topik [2]
dokumen komputer: 'panas' diberi topik [0]`,
      catatan: `**Di keduanya.** LDA tidak menaruh **kata** di satu topik. Ia menaruh **setiap kemunculannya**. "Panas" di dokumen resep masuk ke topik masak, "panas" di dokumen server masuk ke topik komputer.

**Yang menentukan adalah teman-temannya** di dokumen yang sama. Faktor pertama di rumusnya bekerja di sini.

**Ini kelebihan LDA dibanding klasterisasi kata,** yang memaksa setiap kata memilih satu kelompok.`
    },
    {
      petunjuk: 'α adalah hitungan bayangan yang ditambahkan ke setiap topik di setiap dokumen. Dokumennya berisi 20 kata. Seberapa besar 5 itu?',
      bahasa: 'python',
      kode: `import random
from collections import Counter
TEMA = ["gol tim pemain liga pelatih stadion".split(), "resep bumbu goreng panci garam pedas".split(), "kode server data program memori jaringan".split()]
r = random.Random(3); dok = [[r.choice(TEMA[i % 3]) for _ in range(20)] for i in range(45)]; V = 18
def lda(alfa, K=3, beta=.05, putaran=100):
    r = random.Random(1); z = [[r.randrange(K) for _ in d] for d in dok]; nd = [Counter(a) for a in z]; nk = [Counter() for _ in range(K)]
    for d, a in zip(dok, z):
        for k, t in zip(d, a): nk[t][k] += 1
    tot = [sum(c.values()) for c in nk]
    for _ in range(putaran):
        for i, d in enumerate(dok):
            for j, k in enumerate(d):
                t = z[i][j]; nd[i][t] -= 1; nk[t][k] -= 1; tot[t] -= 1
                t = r.choices(range(K), [(nd[i][s] + alfa) * (nk[s][k] + beta) / (tot[s] + beta * V) for s in range(K)])[0]
                z[i][j] = t; nd[i][t] += 1; nk[t][k] += 1; tot[t] += 1
    return [[(n[t] + alfa) / (20 + K * alfa) for t in range(K)] for n in nd]
for a in (.01, .1, 5, 50): h = lda(a); print(f"alfa {a:<5}: topik terbesar di setiap dokumen, rata-rata {sum(map(max, h)) / 45:.0%} | dokumen pertama", sorted((round(v, 2) for v in h[0]), reverse=True))`,
      keluaran: `alfa 0.01 : topik terbesar di setiap dokumen, rata-rata 100% | dokumen pertama [1.0, 0.0, 0.0]
alfa 0.1  : topik terbesar di setiap dokumen, rata-rata 99% | dokumen pertama [0.99, 0.0, 0.0]
alfa 5    : topik terbesar di setiap dokumen, rata-rata 71% | dokumen pertama [0.71, 0.14, 0.14]
alfa 50   : topik terbesar di setiap dokumen, rata-rata 38% | dokumen pertama [0.41, 0.29, 0.29]`,
      catatan: `**Campurannya menjadi lebih rata.** Padahal setiap dokumen di sini benar-benar dibuat dari satu tema.

**Kenapa:** α = 5 berarti "sebelum membaca dokumennya, anggap sudah ada 5 kata dari setiap topik". Untuk dokumen berisi 20 kata, tambahan 15 kata bayangan itu sangat besar. Pada α = 50, isi dokumennya hampir tidak terdengar lagi.

**Kapan α besar cocok:** dokumen yang panjang dan memang membahas banyak hal, misalnya buku. Untuk ulasan dan berita pendek, pakai yang kecil.

**Patokan yang sering dipakai:** 1/K untuk setiap topik.`
    },
    {
      petunjuk: 'Nomornya acak, tetapi isinya tidak. Bandingkan 10 kata teratasnya.',
      jawab: `**Caranya:**

1. Ambil kata teratas setiap topik dari kedua benih
2. Hitung kesamaan setiap pasangan dengan Jaccard: irisan dibagi gabungan
3. Pasangkan satu-satu, yang jumlah kesamaannya terbesar
4. Topik yang kesamaannya di atas 0,6 disebut **stabil**`,
      bahasa: 'python',
      kode: `from itertools import permutations
benih1 = [{"program", "server", "data", "kode", "memori"}, {"tim", "gol", "liga", "pemain", "pelatih"}, {"pedas", "resep", "garam", "panci", "bumbu"}]
benih2 = [{"tim", "liga", "gol", "stadion", "pemain"}, {"garam", "bumbu", "resep", "goreng", "pedas"}, {"data", "program", "resep", "liga", "jaringan"}]
J = lambda a, b: len(a & b) / len(a | b)
print("kesamaan setiap pasangan:")
for i, a in enumerate(benih1): print(f"  topik {i} benih 1:", [round(J(a, b), 2) for b in benih2])
p = max(permutations(range(3)), key=lambda p: sum(J(benih1[i], benih2[j]) for i, j in enumerate(p)))
for i, j in enumerate(p): s = J(benih1[i], benih2[j]); print(f"topik {i} <-> topik {j}: {s:.2f} {'stabil' if s >= .6 else 'TIDAK stabil, jangan diberi nama dulu'}")`,
      keluaran: `kesamaan setiap pasangan:
  topik 0 benih 1: [0.0, 0.0, 0.25]
  topik 1 benih 1: [0.67, 0.0, 0.11]
  topik 2 benih 1: [0.0, 0.67, 0.11]
topik 0 <-> topik 2: 0.25 TIDAK stabil, jangan diberi nama dulu
topik 1 <-> topik 0: 0.67 stabil
topik 2 <-> topik 1: 0.67 stabil`,
      catatan: `**Kenapa harus satu-satu:** kalau setiap topik bebas memilih pasangan terbaiknya, dua topik bisa memilih pasangan yang sama, dan topik yang hilang tidak ketahuan.

**Untuk banyak topik,** mencoba semua permutasi terlalu lama. Pakai algoritma Hungarian.

**Lakukan dengan lima benih atau lebih.** Topik yang muncul di semuanya boleh dilaporkan. Yang hanya muncul sekali kemungkinan besar kebetulan.`
    }
  ]
});

TOPICS.push({
  id: 'teks-vektor-kata',
  judul: 'Vektor Kata: PPMI & Embedding',
  kategori: 'teks',
  tag: ['embedding', 'PPMI', 'ko-okurensi', 'vektor kata', 'word2vec', 'kosinus', 'semantik'],
  ringkas: 'Kata yang muncul di lingkungan serupa cenderung bermakna serupa; dengan menghitung tetangganya, setiap kata menjadi vektor yang bisa dibandingkan.',

  fungsi: `**Memberi komputer gambaran bahwa "kopi" lebih dekat ke "teh" daripada ke "kucing".**

Terpakai di:

- **Pencarian makna** — "notebook" menemukan "laptop"
- **Masukan model bahasa** — lapisan pertama setiap transformer
- **Sinonim otomatis** — memperluas kueri
- **Rekomendasi** — barang yang dibeli di "kalimat" yang sama`,

  feynman: {
    inti: `Kamu tidak tahu arti kata "**zibo**". Lalu kamu membaca: "Ia minum segelas zibo hangat", "Zibo ini terlalu manis", "Zibo tumpah di meja". Tanpa kamus, kamu tahu zibo adalah **minuman**.

Kamu menebak dari teman-teman katanya. "Kopi" dan "teh" jarang muncul di kalimat yang sama, tetapi mereka **bergaul dengan kata yang sama**: segelas, minum, panas. Itu yang membuat mereka mirip.

Komputer bisa melakukan hal yang sama: untuk setiap kata, catat siapa saja temannya. Catatan itu menjadi deretan angka, dan deretan angka bisa dibandingkan.`,
    istilah: [
      { awam: 'kata dikenal dari pergaulannya', teknis: 'hipotesis distribusional' },
      { awam: 'hitungan muncul berdekatan', teknis: 'ko-okurensi' },
      { awam: 'lebih sering bersama daripada kebetulan', teknis: 'PMI / PPMI' },
      { awam: 'deretan angka padat untuk satu kata', teknis: 'embedding' },
      { awam: 'satu bentuk, beberapa arti', teknis: 'polisemi' }
    ],
    uji: [
      'Kenapa "kopi" dan "teh" mirip, padahal jarang muncul bersama?',
      'Kenapa lawan kata sering terlihat mirip?',
      'Kenapa satu vektor per kata bermasalah untuk kata "bisa"?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat vektor kata dari teks sendiri dan mengetahui kapan hasilnya tidak bisa dipercaya.',
    alat: ['Python', 'gensim, fastText, atau sentence-transformers untuk pekerjaan nyata', 'Teks sebanyak mungkin'],
    langkah: [
      { judul: 'Tentukan jendelanya',
        isi: `Jendela 2 menangkap kata sejenis; jendela 5–10 menangkap tema yang sama.` },
      { judul: 'Hitung ko-okurensi',
        isi: `Untuk setiap kata, hitung kata lain yang berada di dalam jendelanya.` },
      { judul: 'Ubah menjadi PPMI',
        isi: `Tanpa ini, "di" dan "yang" menguasai semua vektor.` },
      { judul: 'Ringkas dimensinya',
        isi: `SVD memadatkan puluhan ribu kolom menjadi 100–300. Prinsipnya sama dengan PCA.` },
      { judul: 'Periksa tetangga beberapa kata',
        isi: `Pilih 20 kata yang kamu pahami, lalu lihat lima terdekatnya. Kalau banyak yang aneh, datanya kurang.` }
    ],
    cek: [
      'Kata yang sangat jarang dibuang',
      'Tetangga terdekat diperiksa mata',
      'Kata berarti ganda dicatat',
      'Ukuran korpusnya disebutkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — mengenal kata dari pergaulannya',

  konsep: `
**Dari hitungan ke PPMI**

Hitungan mentah dikuasai kata umum. PMI bertanya: **seberapa lebih sering** dua kata muncul bersama dibandingkan kalau keduanya saling bebas?

**PMI(a, b) = log₂( P(a, b) / (P(a) · P(b)) )**

Nilai negatif biasanya tidak andal, jadi diganti nol. Itulah PPMI (positive PMI).

**Dari jarang ke padat**

Vektor PPMI sepanjang kosakata dan kebanyakan berisi nol. Dua cara memadatkannya:

- **SVD** — meringkas matriksnya
- **word2vec** — melatih model kecil yang menebak kata dari tetangganya

Keduanya berkerabat: word2vec dengan sampel negatif pada dasarnya memfaktorkan matriks PMI yang digeser.

**Batas vektor statis**

- **Satu kata, satu vektor** — "bisa" ular dan "bisa" mampu bercampur
- **Lawan kata mirip** — "panas" dan "dingin" punya teman yang sama
- **Bias ikut terbawa** — kalau teks latihnya berprasangka, vektornya juga

**Embedding kontekstual**

Transformer memberi vektor berbeda untuk kata yang sama di kalimat berbeda. Untuk pencarian, yang dipakai biasanya **vektor kalimat**, disimpan di basis data vektor, lalu dicari tetangga terdekatnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def ppmi(korpus):
    c, n = hitung(korpus)            # pasangan dan total tiap kata
    t = sum(n.values())
    v = {a: {} for a in n}
    for (a, b), f in c.items():
        p = math.log2(f * t / (n[a] * n[b]))
        if p > 0:
            v[a][b] = p
    return v`,
      penjelasan: `
**Bagian 1**: dari 3.000 kalimat buatan, "kucing" dan "anjing" **tidak pernah** berada di kalimat yang sama.

**Bagian 2**: menurut hitungan mentah, teman utama "kucing" adalah "di". PPMI menurunkannya dan menaikkan "memberi", "makan", serta "berlari".

**Bagian 3**: kucing–anjing tetap mendapat 1,00, karena temannya sama. Kucing–budi 0,45 karena keduanya tidur dan muncul di kalimat memberi makan. Kucing–kopi 0,00.

**Bagian 5**: "panas" dan "dingin" mendapat 0,70. Kemiripan di sini berarti **bisa saling menggantikan di kalimat**, bukan berarti sama artinya.

**Bagian 6**: dengan 30 kalimat pun polanya masih terlihat, karena kalimatnya hanya dibuat dari tujuh pola. Teks nyata jauh lebih beragam dan memerlukan jauh lebih banyak data.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Vektor kata dari hitungan tetangga: PPMI dan
# kemiripan kosinus.
# ============================================
import math
import random
from collections import Counter

acak = random.Random(10)
hewan = ["kucing", "anjing", "kelinci"]
minum = ["kopi", "teh", "susu"]
orang = ["budi", "sari", "andi"]
pola = [
    lambda: [acak.choice(orang), "memberi", "makan", acak.choice(hewan)],
    lambda: [acak.choice(hewan), "tidur", "di", "sofa"],
    lambda: [acak.choice(hewan), "berlari", "di", "taman"],
    lambda: [acak.choice(orang), "minum", acak.choice(minum), "panas"],
    lambda: ["segelas", acak.choice(minum), "di", "meja"],
    lambda: [acak.choice(orang), "membeli", acak.choice(minum)],
    lambda: [acak.choice(orang), "tidur", "di", "kamar"],
]
korpus = [acak.choice(pola)() for _ in range(3000)]
bersama = sum("kucing" in k and "anjing" in k for k in korpus)
print("1)", len(korpus), "kalimat; 'kucing' dan 'anjing' dalam satu"
      " kalimat:", bersama)


def hitung(korpus, jendela=2):
    c, n = Counter(), Counter()
    for k in korpus:
        for i, a in enumerate(k):
            for j in range(max(0, i - jendela),
                           min(len(k), i + jendela + 1)):
                if i != j:
                    c[a, k[j]] += 1
                    n[a] += 1
    return c, n


def ppmi(korpus):
    c, n = hitung(korpus)
    t = sum(n.values())
    v = {a: {} for a in n}
    for (a, b), f in c.items():
        p = math.log2(f * t / (n[a] * n[b]))
        if p > 0:
            v[a][b] = p
    return v


def kosinus(a, b):
    d = sum(x * b.get(k, 0) for k, x in a.items())
    return d / math.sqrt(sum(x * x for x in a.values())
                         * sum(x * x for x in b.values()))


V = ppmi(korpus)
print("\n2) Tetangga kata 'kucing' menurut hitungan dan PPMI")
c, n = hitung(korpus)
t = [(f, b) for (a, b), f in c.items() if a == "kucing"]
print("  hitungan:", [(b, f) for f, b in sorted(t, reverse=True)[:4]])
print("  PPMI    :", [(b, round(x, 2)) for b, x in
                      sorted(V["kucing"].items(),
                             key=lambda s: -s[1])[:4]])

print("\n3) Kemiripan kosinus")
for a, b in (("kucing", "anjing"), ("kopi", "teh"), ("budi", "sari"),
             ("kucing", "budi"), ("kucing", "kopi")):
    print(f"  {a:<7}- {b:<7}: {kosinus(V[a], V[b]):.2f}")

print("\n4) Kata paling mirip")
for a in ("susu", "andi", "sofa"):
    s = sorted(((kosinus(V[a], V[b]), b) for b in V if b != a),
               reverse=True)[:2]
    print(f"  {a}:", [(b, round(x, 2)) for x, b in s])

print("\n5) Lawan kata ikut terlihat mirip")
k2 = korpus + [["kopi", "ini", acak.choice(["panas", "dingin"]),
                "sekali"] for _ in range(300)]
W = ppmi(k2)
print(f"  panas - dingin: {kosinus(W['panas'], W['dingin']):.2f}")
print("\n6) Data sedikit: 30 kalimat saja")
W = ppmi(korpus[:30])
print(f"  kucing - anjing: {kosinus(W['kucing'], W['anjing']):.2f}"
      f"   kucing - budi: {kosinus(W['kucing'], W['budi']):.2f}")`
  },

  output: `1) 3000 kalimat; 'kucing' dan 'anjing' dalam satu kalimat: 0

2) Tetangga kata 'kucing' menurut hitungan dan PPMI
  hitungan: [('di', 282), ('tidur', 141), ('berlari', 141), ('memberi', 133)]
  PPMI    : [('memberi', 1.88), ('makan', 1.88), ('berlari', 1.87), ('tidur', 0.96)]

3) Kemiripan kosinus
  kucing - anjing : 1.00
  kopi   - teh    : 0.99
  budi   - sari   : 0.99
  kucing - budi   : 0.45
  kucing - kopi   : 0.00

4) Kata paling mirip
  susu: [('kopi', 1.0), ('teh', 0.99)]
  andi: [('budi', 1.0), ('sari', 0.98)]
  sofa: [('kamar', 1.0), ('kucing', 0.37)]

5) Lawan kata ikut terlihat mirip
  panas - dingin: 0.70

6) Data sedikit: 30 kalimat saja
  kucing - anjing: 0.98   kucing - budi: 0.48`,

  proyek: [
    {
      nama: 'Vektor dari situs ini: "akar" ternyata bukan milik pohon',
      isi: `Kubuat vektor 100 dimensi dari 299 topik situs ini, untuk 1.892 kata yang muncul sedikitnya 15 kali, dengan jendela 5. Tetangga terdekatnya:

| Kata | Tetangga terdekat |
|---|---|
| kunci | privat (0,77), publik (0,60) |
| memori | cache (0,70), register, CPU |
| pohon | tree (0,67), BST, simpul |
| warna | terang (0,68), piksel, cahaya |
| **akar** | **simpangan (0,67)**, bakunya, populasi |
| **stok** | simpangan (0,46), pendaftaran, tunggu |

Kebanyakan masuk akal, dan "pohon" bahkan menemukan padanan Inggrisnya. Tetapi "akar" mengarah ke statistika, dari "akar kuadrat" di rumus simpangan baku, dan bukan ke simpul akar pada pohon. Satu vektor harus memilih satu suasana, dan yang lebih sering menang.

"Stok" menunjukkan masalah lain: tetangganya tidak jelas dan skornya rendah. Itu tanda **datanya kurang**. Dua ratus ribu kata terdengar banyak, padahal vektor kata yang umum dipakai dilatih dengan miliaran.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membaca kemiripan kosinus sebagai kesamaan arti.',
      kenapa: 'Lawan kata punya lingkungan yang sama.',
      benar: 'Sebut "dipakai di konteks yang serupa".'
    },
    {
      salah: 'Melatih vektor dari ratusan kalimat nyata.',
      kenapa: 'Kebanyakan kata terlalu jarang untuk punya teman yang stabil.',
      benar: 'Pakai vektor yang sudah dilatih, lalu sesuaikan kalau perlu.'
    },
    {
      salah: 'Memakai hitungan mentah sebagai vektor.',
      kenapa: 'Kata umum menguasai semuanya.',
      benar: 'Pakai PPMI atau bobot sejenis.'
    },
    {
      salah: 'Mencampur vektor dari dua model.',
      kenapa: 'Setiap model punya ruangnya sendiri, sehingga angkanya tidak sebanding.',
      benar: 'Buat vektor dokumen dan kueri dengan model yang sama.'
    }
  ],

  analogi: `Bayangkan **denah tempat duduk pesta pernikahan** selama bertahun-tahun.

Kamu tidak kenal siapa pun, tetapi kamu mencatat siapa duduk dekat siapa. Dua orang yang tidak pernah duduk bersebelahan ternyata selalu dikelilingi orang yang sama. Kemungkinan mereka punya peran serupa: sama-sama penyanyi, sama-sama penghulu.

Orang yang punya dua peran, misalnya penyanyi sekaligus sepupu mempelai, akan tampak membingungkan di catatanmu. Itulah kata berarti ganda.`,

  latihan: [
    'Kata A muncul 100 kali, B 50 kali, bersama 20 kali, dari 10.000 pasangan. Hitung PMI-nya.',
    'Tambahkan kalimat tentang "bisa ular" dan "bisa berenang". Kata apa yang menjadi tetangga "bisa"?',
    'Ubah jendela menjadi 1, lalu bandingkan kemiripan kucing–budi. Jelaskan perubahannya.',
    'Bagaimana cara memakai gagasan ini untuk merekomendasikan barang dari riwayat belanja?'
  ],
  kunci: [
    {
      petunjuk: 'Bandingkan peluang muncul bersama dengan perkalian peluang masing-masing. Lalu ambil logaritma basis 2.',
      jawab: `P(A, B) = 20 / 10.000 = 0,002

P(A) × P(B) = 0,01 × 0,005 = 0,00005

PMI = log₂(0,002 / 0,00005) = log₂(40) = **5,32**

**Artinya:** keduanya muncul bersama 40 kali lebih sering daripada kalau tidak ada hubungannya.`,
      bahasa: 'python',
      kode: `import math
def pmi(a, b, ab, n): return math.log2((ab / n) / (a / n * b / n))
print("soal ini            :", round(pmi(100, 50, 20, 10_000), 2))
print("bebas, tak ada hubungan:", round(pmi(100, 500, 5, 10_000), 2))
print("dua kata langka, bertemu sekali:", round(pmi(1, 1, 1, 10_000), 2))`,
      keluaran: `soal ini            : 5.32
bebas, tak ada hubungan: 0.0
dua kata langka, bertemu sekali: 13.29`,
      catatan: '**Baris terakhir adalah kelemahannya.** Dua salah ketik yang kebetulan bertemu sekali mendapat PMI tertinggi. Karena itu kata yang muncul kurang dari, misalnya, lima kali dibuang dulu.'
    },
    {
      petunjuk: '"Bisa" sebagai racun ditemani "ular". "Bisa" sebagai mampu ditemani kata kerja. Tetapi vektornya hanya satu.',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(10); hewan = ["ular", "kobra", "kalajengking"]; orang = ["budi", "sari", "andi"]
pola = [lambda: [r.choice(hewan), "punya", "bisa", "mematikan"], lambda: ["racun", r.choice(hewan), "sangat", "mematikan"], lambda: [r.choice(orang), "bisa", r.choice(["berenang", "memasak", "menyanyi"])], lambda: [r.choice(orang), "mampu", r.choice(["berenang", "memasak", "menyanyi"])], lambda: [r.choice(orang), "melihat", r.choice(hewan)], lambda: [r.choice(hewan), "punya", "racun", "mematikan"]]
def ppmi(korpus, j=2):
    c, n = Counter(), Counter()
    for k in korpus:
        for i, a in enumerate(k):
            for b in k[max(0, i - j):i] + k[i + 1:i + j + 1]: c[a, b] += 1; n[a] += 1
    t = sum(n.values()); v = {a: {} for a in n}
    for (a, b), f in c.items():
        p = math.log2(f * t / n[a] / n[b])
        if p > 0: v[a][b] = p
    return v
kos = lambda a, b: sum(x * b.get(k, 0) for k, x in a.items()) / math.sqrt(sum(x * x for x in a.values()) * sum(x * x for x in b.values()))
V = ppmi([r.choice(pola)() for _ in range(4000)])
print("muncul di sekitar 'bisa':", sorted(k for k, x in V["bisa"].items() if x > .3))
for k in ("mampu", "racun"): print(f"kemiripan bisa - {k}: {kos(V['bisa'], V[k]):.2f}")
print(f"kemiripan mampu - racun: {kos(V['mampu'], V['racun']):.2f}")`,
      keluaran: `muncul di sekitar 'bisa': ['andi', 'berenang', 'budi', 'memasak', 'mematikan', 'menyanyi', 'punya', 'sari']
kemiripan bisa - mampu: 0.93
kemiripan bisa - racun: 0.15
kemiripan mampu - racun: 0.00`,
      catatan: `**Tetangganya bercampur:** ada kata tentang racun, ada kata tentang kemampuan. Vektornya sangat mirip dengan "mampu", tetapi masih membawa sedikit kemiripan dengan "racun". Padahal "mampu" dan "racun" sendiri tidak punya kemiripan sama sekali.

**Makna yang lebih sering dipakai menang.** Di teks biasa, "bisa" hampir selalu berarti mampu, sehingga makna racunnya nyaris tidak terlihat.

**Penyelesaiannya: vektor per kemunculan,** bukan per kata. Itulah yang dilakukan BERT dan sejenisnya: "bisa" di kedua kalimat mendapat vektor yang berbeda.`
    },
    {
      petunjuk: 'Dengan jendela 1, hanya kata yang tepat di sebelahnya yang dihitung. Teman bersama apa yang hilang?',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(10); hewan = ["kucing", "anjing", "kelinci"]; minum = ["kopi", "teh", "susu"]; orang = ["budi", "sari", "andi"]
pola = [lambda: [r.choice(orang), "memberi", "makan", r.choice(hewan)], lambda: [r.choice(hewan), "tidur", "di", "sofa"], lambda: [r.choice(hewan), "berlari", "di", "taman"], lambda: [r.choice(orang), "minum", r.choice(minum), "panas"], lambda: ["segelas", r.choice(minum), "di", "meja"], lambda: [r.choice(orang), "membeli", r.choice(minum)], lambda: [r.choice(orang), "tidur", "di", "kamar"]]
korpus = [r.choice(pola)() for _ in range(3000)]
def ppmi(j):
    c, n = Counter(), Counter()
    for k in korpus:
        for i, a in enumerate(k):
            for b in k[max(0, i - j):i] + k[i + 1:i + j + 1]: c[a, b] += 1; n[a] += 1
    t = sum(n.values()); v = {a: {} for a in n}
    for (a, b), f in c.items():
        p = math.log2(f * t / n[a] / n[b])
        if p > 0: v[a][b] = p
    return v
kos = lambda a, b: sum(x * b.get(k, 0) for k, x in a.items()) / math.sqrt(sum(x * x for x in a.values()) * sum(x * x for x in b.values()))
for j in (1, 2):
    V = ppmi(j); print(f"jendela {j}: kucing-budi {kos(V['kucing'], V['budi']):.2f}, kucing-anjing {kos(V['kucing'], V['anjing']):.2f} | teman bersama kucing dan budi: {sorted(set(V['kucing']) & set(V['budi']))}")`,
      keluaran: `jendela 1: kucing-budi 0.13, kucing-anjing 1.00 | teman bersama kucing dan budi: ['tidur']
jendela 2: kucing-budi 0.45, kucing-anjing 1.00 | teman bersama kucing dan budi: ['makan', 'memberi', 'tidur']`,
      catatan: `**Kemiripannya turun.** Dengan jendela 2, "budi memberi makan kucing" membuat keduanya berbagi "memberi" dan "makan". Dengan jendela 1, Budi hanya bertetangga dengan "memberi", kucing hanya dengan "makan". Yang tersisa hanya "tidur".

**Kucing dan anjing tetap sama miripnya,** karena keduanya berada di posisi yang persis sama.

**Aturan umumnya:**

- **Jendela kecil:** kata yang bisa **saling menggantikan** (kucing dan anjing)
- **Jendela besar:** kata yang **satu topik** (kucing dan makan)`
    },
    {
      petunjuk: 'Ganti "kalimat" dengan "keranjang", dan "kata" dengan "barang".',
      jawab: `**Satu keranjang belanja = satu kalimat.** Barang yang dibeli bersama = kata yang bertetangga. Dari sana muncul dua macam rekomendasi:

| Yang dihitung | Artinya | Dipakai di |
|---|---|---|
| PMI langsung | sering dibeli **bersama** | halaman keranjang: "jangan lupa..." |
| Kemiripan vektor | bisa **menggantikan** | halaman barang habis: "coba yang ini" |`,
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(4); B = []
for _ in range(3000):
    k = [r.choice(["kopi A", "kopi B"]), "gula"] if r.random() < .5 else [r.choice(["sampo X", "sampo Y"]), "sabun"]
    B.append(k + (["kantong"] if r.random() < .8 else []))
n = Counter(b for k in B for b in k); c = Counter((a, b) for k in B for a in k for b in k if a != b); t = sum(c.values()); m = Counter()
for (a, b), f in c.items(): m[a] += f
V = {a: {b: max(0, math.log2(c[a, b] * t / m[a] / m[b])) for b in n if c[a, b]} for a in n}
kos = lambda a, b: sum(x * b.get(k, 0) for k, x in a.items()) / (math.sqrt(sum(x * x for x in a.values()) * sum(x * x for x in b.values())) or 1)
for x in ("kopi A", "sampo X"):
    print(f"{x}: dibeli bersama -> {max(V[x], key=V[x].get)}, penggantinya -> {max((b for b in V if b != x), key=lambda b: kos(V[x], V[b]))}")
print("'kantong' paling sering dibeli bersama kopi A?", c["kopi A", "kantong"], "kali, tetapi PMI-nya", round(V["kopi A"]["kantong"], 2))`,
      keluaran: `kopi A: dibeli bersama -> gula, penggantinya -> kopi B
sampo X: dibeli bersama -> sabun, penggantinya -> sampo Y
'kantong' paling sering dibeli bersama kopi A? 613 kali, tetapi PMI-nya 0.55`,
      catatan: `**Kopi A dan kopi B hampir tidak pernah dibeli bersama,** tetapi vektornya hampir sama, karena keduanya ditemani gula.

**PPMI juga menyingkirkan kantong belanja,** yang ada di mana-mana dan tidak berguna sebagai rekomendasi.

**Barang baru tidak punya riwayat,** jadi tidak punya vektor. Untuk itu, pakai kategorinya dulu.`
    }
  ]
});

TOPICS.push({
  id: 'teks-ekstraksi',
  judul: 'Ekstraksi Informasi & Peringkasan',
  kategori: 'teks',
  tag: ['regex', 'ekstraksi informasi', 'NER', 'PMI', 'TextRank', 'ringkasan', 'presisi recall'],
  ringkas: 'Ekstraksi mengubah teks bebas menjadi baris data dengan pola dan statistik, sedangkan peringkasan memilih kalimat yang paling terhubung dengan kalimat lainnya.',

  fungsi: `**Mengambil data terstruktur dari tulisan, dan memadatkan tulisan panjang.**

Terpakai di:

- **Pesanan lewat chat** — barang, ukuran, harga, tanggal
- **Struk dan faktur** — setelah OCR
- **Daftar pustaka** — DOI, tahun, dan ISSN
- **Ringkasan dokumen** — kalimat kunci dari laporan panjang`,

  feynman: {
    inti: `Kamu punya setumpuk surat dan sebuah **formulir kosong**: nama, tanggal, jumlah. Tugasmu membaca setiap surat dan mengisi formulirnya. Itulah ekstraksi informasi.

Untuk tanggal dan harga, kamu tidak perlu memahami suratnya. Cukup cari **bentuknya**: angka, garis miring, angka. Pola bentuk seperti ini ditulis sebagai regex. Untuk nama orang atau tempat, bentuk saja tidak cukup; di situ diperlukan model yang belajar dari contoh.

Meringkas lain lagi. Anggap setiap kalimat adalah warga desa, dan dua kalimat berteman kalau memakai kata yang sama. Kalimat yang **temannya paling banyak** biasanya mewakili isi seluruhnya.`,
    istilah: [
      { awam: 'mencari menurut bentuknya', teknis: 'regular expression (regex)' },
      { awam: 'mengenali nama orang, tempat, lembaga', teknis: 'NER (named entity recognition)' },
      { awam: 'dua kata yang terlalu sering bersama untuk kebetulan', teknis: 'kolokasi' },
      { awam: 'kalimat yang paling banyak terhubung', teknis: 'TextRank' },
      { awam: 'memilih kalimat asli, tidak menulis baru', teknis: 'ringkasan ekstraktif' }
    ],
    uji: [
      'Kapan regex cukup, dan kapan diperlukan model?',
      'Kenapa presisi dan recall harus dilaporkan keduanya?',
      'Apa beda ringkasan ekstraktif dan abstraktif?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengambil data dari teks bebas dan mengukur ketepatannya.',
    alat: ['Python dengan modul re', 'spaCy atau model NER untuk nama', '50 contoh yang sudah ditandai manual'],
    langkah: [
      { judul: 'Tentukan formulirnya',
        isi: `Tulis kolom yang dicari, tipenya, dan apa yang dilakukan kalau tidak ada.` },
      { judul: 'Kumpulkan ragam penulisannya',
        isi: `Rp50.000, 50rb, 50 ribu, 50k, dan 1,5 juta. Kumpulkan dari data nyata.` },
      { judul: 'Tulis pola dan ujinya sekaligus',
        isi: `Setiap ragam menjadi satu kasus uji, termasuk contoh yang **tidak** boleh cocok.` },
      { judul: 'Ubah ke bentuk baku',
        isi: `Harga menjadi bilangan bulat dan tanggal menjadi YYYY-MM-DD. Tolak yang tidak masuk akal.` },
      { judul: 'Ukur presisi dan recall',
        isi: `Bandingkan dengan 50 contoh yang ditandai manual. Simpan teks aslinya untuk diperiksa ulang.` }
    ],
    cek: [
      'Ada contoh negatif di kasus uji',
      'Tanggal yang tidak mungkin ditolak',
      'Nilai yang tidak ditemukan dibedakan dari nol',
      'Hasil penting ditinjau manusia sebelum dipakai'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari tulisan bebas menjadi baris tabel',

  konsep: `
**Tiga tingkat ekstraksi**

- **Pola** — regex; tepat, cepat, dan rapuh terhadap ragam baru
- **Statistik** — mencari frasa yang berulang tidak wajar
- **Model** — NER atau LLM; lentur, lebih mahal, dan bisa mengarang

**Regex yang sering dipakai**

- \`\\d{1,2}\` — satu atau dua angka
- \`(?:rb|ribu)\` — salah satu, tanpa disimpan sebagai grup
- \`\\b\` — batas kata, supaya "s" tidak cocok di tengah kata
- \`\\s?\` — boleh ada satu spasi

Hindari pengulangan bertumpuk seperti \`(a+)+\`. Pada masukan tertentu waktunya meledak, dan itu bisa dipakai untuk melumpuhkan server (ReDoS).

**Frasa khas dengan PMI**

Sama seperti di Vektor Kata, tetapi untuk pasangan yang **bersebelahan**. PMI melebih-lebihkan pasangan langka, jadi beri syarat minimal kemunculan.

**TextRank**

1. Setiap kalimat menjadi simpul.
2. Bobot sisi = banyak kata yang sama, dibagi panjang kalimatnya.
3. Jalankan PageRank: kalimat penting kalau terhubung dengan kalimat penting.

**Ekstraktif dan abstraktif**

Ringkasan ekstraktif memilih kalimat asli, jadi kalimatnya tidak mungkin dikarang, tetapi sambungannya bisa janggal. Ringkasan abstraktif, seperti buatan LLM, menulis kalimat baru yang lebih enak dibaca, tetapi **bisa menambahkan hal yang tidak ada**. Periksa angka dan namanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`UANG = r"rp\s?([\d.]+)|(\d+)\s?(?:rb|ribu)"
m = re.search(UANG, s)
uang = (int(m[1].replace(".", "")) if m[1] else int(m[2]) * 1000)

# TextRank: 100 putaran PageRank antarkalimat
r = [0.15 / n + 0.85 * sum(S[j][i] / sum(S[j]) * r[j]
     for j in range(n) if sum(S[j])) for i in range(n)]`,
      penjelasan: `
**Bagian 1**: tiga pesan dengan gaya berbeda menjadi tiga baris seragam. Pesan ketiga dikenali sebagai pertanyaan, dan tanggalnya kosong.

**Bagian 2**: "kunci tamu" dan "basis data" ditemukan sebagai frasa. "Data menyimpan" ikut muncul dan itu **salah**: hanya potongan kalimat yang kebetulan berulang. Teks sependek ini terlalu sedikit untuk PMI.

**Bagian 3**: kalimat tentang diskon kopi berada di urutan terakhir (0,025), karena tidak berbagi kata dengan yang lain. Kalimat teratasnya menyebut kunci, basis data, dan baris sekaligus.

**Bagian 4**: "3 ribu lembar" dibaca sebagai uang (presisi 2/3), sedangkan "1,5 juta" dan "100k" terlewat (recall 2/4). Pola yang tampak sempurna di tiga contoh ternyata bocor di contoh keempat.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dari teks bebas menjadi data: regex, frasa
# khas (PMI), dan ringkasan TextRank.
# ============================================
import math
import re
from collections import Counter

chat = """Kak pesan 2 kaos hitam ukuran L, transfer Rp150.000 tgl 3/12/2026
order 1 hoodie abu ukuran XL ya, sudah bayar 275rb tanggal 04-12-2026
mau tanya, kaos putih ukuran M masih ada? harganya 75 ribu kan"""

print("1) Mengambil data dari pesan")
UANG = r"rp\s?([\d.]+)|(\d+)\s?(?:rb|ribu)"
for b in chat.split("\n"):
    s = b.lower()
    m = re.search(UANG, s)
    uang = (int(m[1].replace(".", "")) if m[1] else int(m[2]) * 1000)
    uk = re.search(r"ukuran (xl|l|m|s)\b", s)
    tg = re.search(r"(\d{1,2})[/-](\d{1,2})[/-](\d{4})", s)
    jenis = "pesan" if re.search(r"\b(pesan|order)\b", s) else "tanya"
    print(f"  {jenis:<5} | {uk[1].upper():<2} | {uang:7} |",
          f"{tg[3]}-{int(tg[2]):02}-{int(tg[1]):02}" if tg else "-")

artikel = """Basis data menyimpan data dalam tabel yang saling terhubung.
Kunci utama membedakan setiap baris di dalam tabel.
Kunci tamu menghubungkan satu tabel dengan tabel lain.
Tanpa kunci tamu, basis data bisa menyimpan baris yang kehilangan induknya.
Kopi di kantin sedang diskon hari ini.
Indeks membuat pencarian baris di tabel basis data menjadi cepat."""
kalimat = artikel.split("\n")
UMUM = set("yang di dan dalam dengan satu bisa ini setiap menjadi"
           " tanpa lain saling".split())
tok = [[k for k in re.findall(r"[a-z]+", s.lower())
        if k not in UMUM] for s in kalimat]

print("\n2) Frasa khas dengan PMI (muncul minimal 2 kali)")
satu = Counter(k for t in tok for k in t)
dua = Counter(p for t in tok for p in zip(t, t[1:]))
n1, n2 = sum(satu.values()), sum(dua.values())
for (a, b), f in dua.items():
    if f >= 2:
        print(f"  {a} {b}: {f} kali, PMI"
              f" {math.log2(f / n2 / (satu[a] / n1 * satu[b] / n1)):.2f}")

print("\n3) Ringkasan: TextRank antarkalimat")


def mirip(a, b):
    a, b = set(a), set(b)
    return len(a & b) / (math.log(len(a)) + math.log(len(b)))


n = len(tok)
S = [[mirip(tok[i], tok[j]) if i != j else 0 for j in range(n)]
     for i in range(n)]
r = [1 / n] * n
for _ in range(100):
    r = [0.15 / n + 0.85 * sum(S[j][i] / sum(S[j]) * r[j]
         for j in range(n) if sum(S[j])) for i in range(n)]
for i in sorted(range(n), key=lambda i: -r[i]):
    print(f"  {r[i]:.3f}  {kalimat[i]}")

print("\n4) Menilai ekstraksi harga pada 5 pesan baru")
uji = [("total 50rb", 50000), ("Rp 1.250.000 lunas", 1250000),
       ("harganya 1,5 juta", 1500000), ("kirim 3 ribu lembar", None),
       ("dp 100k dulu ya", 100000)]
benar = dapat = 0
for s, y in uji:
    m = re.search(UANG, s.lower())
    h = (int(m[1].replace(".", "")) if m[1] else int(m[2]) * 1000)\
        if m else None
    dapat += h is not None
    benar += h is not None and h == y
    print(f"  {s:<22} -> {h}")
print(f"  presisi {benar}/{dapat}, recall"
      f" {benar}/{sum(y is not None for _, y in uji)}")`
  },

  output: `1) Mengambil data dari pesan
  pesan | L  |  150000 | 2026-12-03
  pesan | XL |  275000 | 2026-12-04
  tanya | M  |   75000 | -

2) Frasa khas dengan PMI (muncul minimal 2 kali)
  basis data: 3 kali, PMI 3.46
  data menyimpan: 2 kali, PMI 3.46
  baris tabel: 2 kali, PMI 2.56
  kunci tamu: 2 kali, PMI 3.88

3) Ringkasan: TextRank antarkalimat
  0.193  Tanpa kunci tamu, basis data bisa menyimpan baris yang kehilangan induknya.
  0.174  Indeks membuat pencarian baris di tabel basis data menjadi cepat.
  0.168  Basis data menyimpan data dalam tabel yang saling terhubung.
  0.155  Kunci utama membedakan setiap baris di dalam tabel.
  0.143  Kunci tamu menghubungkan satu tabel dengan tabel lain.
  0.025  Kopi di kantin sedang diskon hari ini.

4) Menilai ekstraksi harga pada 5 pesan baru
  total 50rb             -> 50000
  Rp 1.250.000 lunas     -> 1250000
  harganya 1,5 juta      -> None
  kirim 3 ribu lembar    -> 3000
  dp 100k dulu ya        -> None
  presisi 2/3, recall 2/4`,

  proyek: [
    {
      nama: 'Membaca identitas 26 jurnal secara otomatis (proyek Fuzzy kelompok)',
      isi: `Untuk artikel Fuzzy, kelompokku mengumpulkan 26 berkas PDF jurnal. Untuk catatan ini kuambil teks dua halaman pertamanya, lalu kucari identitasnya dengan regex:

| Yang dicari | Ditemukan di |
|---|---|
| tahun 20xx | 25 berkas |
| kata "abstrak" atau "abstract" | 22 berkas |
| DOI | 19 berkas |
| kata kunci | 19 berkas |
| ISSN | 12 berkas |

DOI-nya rapi: setiap berkas yang punya hanya memuat **satu** DOI yang berbeda, jadi bisa langsung dipakai untuk mencari data pustakanya. Tahun kebalikannya. Hampir semua berkas cocok, tetapi totalnya 160 kecocokan, karena tahun kutipan ikut terambil. **Mudah ditemukan tidak sama dengan mudah ditafsirkan.**

Dengan membandingkan potongan lima kata berurutan, ketahuan juga bahwa dua berkas berisi teks yang sama persis di halaman-halaman itu, walau namanya berbeda. Jadi jurnal uniknya 25. Tujuh berkas tanpa DOI tetap harus diperiksa manual.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menguji regex hanya dengan contoh yang cocok.',
      kenapa: 'Kecocokan palsu tidak akan pernah terlihat.',
      benar: 'Sertakan contoh yang harus ditolak.'
    },
    {
      salah: 'Mengisi nol kalau data tidak ditemukan.',
      kenapa: 'Harga nol dan harga tidak diketahui menjadi sama.',
      benar: 'Simpan sebagai kosong (NULL), lalu tandai untuk diperiksa.'
    },
    {
      salah: 'Memakai regex untuk mengurai HTML atau nama orang.',
      kenapa: 'Bentuknya terlalu beragam dan bersarang.',
      benar: 'Pakai pengurai HTML, atau model NER untuk nama.'
    },
    {
      salah: 'Memercayai ringkasan LLM tanpa memeriksa.',
      kenapa: 'Angka atau nama bisa berubah atau dikarang.',
      benar: 'Cocokkan setiap angka dengan teks aslinya.'
    }
  ],

  analogi: `Bayangkan **petugas pos** yang menyortir surat.

Untuk kode pos, ia tidak membaca suratnya. Ia mencari lima angka berurutan di pojok amplop. Cepat dan hampir selalu benar, sampai ada orang yang menulis nomor telepon di tempat itu.

Untuk surat tanpa kode pos, ia harus **membaca** alamatnya dan memakai pengetahuannya tentang kota. Lebih lambat, dan kadang salah tebak. Sistem yang baik memakai cara pertama kalau bisa, dan cara kedua kalau terpaksa.`,

  latihan: [
    'Perbaiki pola UANG supaya mengenali "1,5 juta" dan "100k", tetapi menolak "3 ribu lembar".',
    'Tulis regex untuk plat nomor kendaraan Indonesia, beserta tiga contoh yang harus ditolak.',
    'Tambahkan pemeriksaan supaya tanggal 31/02/2026 ditolak.',
    'Bandingkan ringkasan TextRank dua kalimat dengan ringkasan buatanmu sendiri. Apa yang hilang?'
  ],
  kunci: [
    {
      petunjuk: 'Tambahkan satuan "juta" dan "k", serta koma desimal. Untuk menolak "3 ribu lembar", lihat kata sesudahnya.',
      bahasa: 'python',
      kode: `import re
SATUAN = {"rb": 1e3, "ribu": 1e3, "k": 1e3, "jt": 1e6, "juta": 1e6}
UANG = re.compile(r"rp\\s?(\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:\\s?(rb|ribu|k|jt|juta)\\b)?|(\\d+(?:,\\d+)?)\\s?(rb|ribu|k|jt|juta)\\b(?!\\s*(?:lembar|buah|pcs|orang|kali|km|meter|kg)\\b)")
def uang(s):
    m = UANG.search(s.lower())
    if not m: return None
    if m[1]: return int(float(m[1].replace(".", "")) * SATUAN.get(m[2], 1))
    return int(float(m[3].replace(",", ".")) * SATUAN[m[4]])
UJI = [("total 50rb", 50000), ("Rp 1.250.000 lunas", 1250000), ("harganya 1,5 juta", 1500000), ("kirim 3 ribu lembar", None), ("dp 100k dulu ya", 100000), ("Rp 75 ribu aja", 75000), ("lari 5k tiap pagi", None), ("3 ribu lembar, total 90rb", 90000)]
for s, y in UJI: print(f"{'ok   ' if uang(s) == y else 'SALAH'} {s:<28} -> {uang(s)}")`,
      keluaran: `ok    total 50rb                   -> 50000
ok    Rp 1.250.000 lunas           -> 1250000
ok    harganya 1,5 juta            -> 1500000
ok    kirim 3 ribu lembar          -> None
ok    dp 100k dulu ya              -> 100000
ok    Rp 75 ribu aja               -> 75000
SALAH lari 5k tiap pagi            -> 5000
ok    3 ribu lembar, total 90rb    -> 90000`,
      catatan: `**\`(?!…)\` berarti "asalkan sesudahnya bukan ini".** Jadi "3 ribu" hanya diterima kalau tidak diikuti lembar, buah, dan sejenisnya.

**Satu masih salah: "lari 5k".** Angkanya memang mirip uang. Untuk memutuskannya, program harus tahu bahwa "lari" bukan pembelian. Di sinilah regex mulai kalah dari model.

**Simpan daftar \`UJI\` itu.** Setiap kali polanya diubah, jalankan lagi. Regex sangat mudah rusak di tempat lain saat diperbaiki di satu tempat.`
    },
    {
      petunjuk: 'Susunannya: 1–2 huruf wilayah, 1–4 angka tanpa nol di depan, lalu 0–3 huruf.',
      bahasa: 'python',
      kode: `import re
PLAT = re.compile(r"[A-Z]{1,2}\\s?[1-9]\\d{0,3}(?:\\s?[A-Z]{1,3})?")
UJI = {"B 1234 ABC": True, "AB 12 CD": True, "d1234xy": True, "L 9": True,
       "ABC 123 D": False, "B 0123 AB": False, "D 12345 XY": False, "B 1234 ABCD": False}
for s, y in UJI.items(): h = bool(PLAT.fullmatch(s.upper())); print(f"{'ok   ' if h == y else 'SALAH'} {s:<13} {'diterima' if h else 'ditolak'}")
print("dicari di dalam kalimat:", re.findall(r"\\b" + PLAT.pattern + r"\\b", "Mobil B 1234 ABC parkir di sebelah AB 12 CD"))`,
      keluaran: `ok    B 1234 ABC    diterima
ok    AB 12 CD      diterima
ok    d1234xy       diterima
ok    L 9           diterima
ok    ABC 123 D     ditolak
ok    B 0123 AB     ditolak
ok    D 12345 XY    ditolak
ok    B 1234 ABCD   ditolak
dicari di dalam kalimat: ['B 1234 ABC', 'AB 12 CD']`,
      catatan: `**Tiga yang harus ditolak dan alasannya:**

- \`ABC 123 D\`: kode wilayah paling banyak dua huruf
- \`B 0123 AB\`: nomor tidak diawali nol
- \`D 12345 XY\`: angkanya paling banyak empat

**\`fullmatch\` penting untuk validasi.** Dengan \`search\`, "B 1234 ABCD" akan diterima, karena sebagian isinya cocok.

**Yang belum diperiksa:** apakah kode wilayahnya benar-benar ada. "QX 12 A" lolos dari pola ini. Untuk itu perlu daftar kode, bukan regex.

**Nomor kendaraan termasuk data yang bisa mengarah ke seseorang.** Jangan dikumpulkan kalau tidak perlu.`
    },
    {
      petunjuk: 'Regex hanya melihat bentuknya. Siapa yang tahu Februari punya berapa hari?',
      bahasa: 'python',
      kode: `import re
from datetime import date
def tanggal(s):
    for h, b, t in re.findall(r"\\b(\\d{1,2})[/-](\\d{1,2})[/-](\\d{4})\\b", s):
        try: yield date(int(t), int(b), int(h))
        except ValueError as e: print(f"   {h}/{b}/{t} ditolak: {e}")
for s in ("bayar 31/02/2026", "tgl 29-2-2028", "tgl 29-2-2026", "3/12/2026 dan 04-12-2026", "12/25/2026"): print(s, "->", [str(d) for d in tanggal(s)])`,
      keluaran: `   31/02/2026 ditolak: day is out of range for month
bayar 31/02/2026 -> []
tgl 29-2-2028 -> ['2028-02-29']
   29/2/2026 ditolak: day is out of range for month
tgl 29-2-2026 -> []
3/12/2026 dan 04-12-2026 -> ['2026-12-03', '2026-12-04']
   12/25/2026 ditolak: month must be in 1..12
12/25/2026 -> []`,
      catatan: `**Serahkan pada pustaka tanggalnya.** Aturan tahun kabisat dan jumlah hari sudah ada di sana. Menulisnya dengan regex menghasilkan pola yang panjang dan hampir pasti salah.

**Yang terakhir ditolak karena bulannya 25.** Itu tanggal gaya Amerika. Yang lebih berbahaya adalah **4/12/2026**: di sini berarti 4 Desember, di sana 12 April, dan keduanya sah. Tidak ada pemeriksaan yang bisa menangkapnya. Formatnya harus diketahui dari sumber datanya.

**Pembagian tugasnya:** regex menemukan kandidat, program memeriksa kebenarannya.`
    },
    {
      petunjuk: 'TextRank memilih kalimat yang paling mirip dengan kalimat lain. Apakah itu sama dengan kalimat yang paling penting?',
      jawab: `**TextRank mengambil dua kalimat teratas:**

- "Tanpa kunci tamu, basis data bisa menyimpan baris yang kehilangan induknya."
- "Indeks membuat pencarian baris di tabel basis data menjadi cepat."

**Ringkasanku:** "Basis data menyimpan data dalam tabel. Kunci utama membedakan baris, kunci tamu menghubungkan tabel, dan indeks mempercepat pencarian."

**Yang hilang dari TextRank:**

1. **Definisinya.** Pembaca tidak pernah diberi tahu apa itu basis data
2. **Kunci utama** sama sekali tidak disebut
3. **Alurnya.** Kalimat pertama dimulai dengan "Tanpa kunci tamu", padahal belum dijelaskan apa itu kunci tamu`,
      bahasa: 'python',
      kode: `import re
gagasan = {"basis data menyimpan tabel": ["data", "tabel"], "kunci utama": ["utama"], "kunci tamu": ["tamu"], "indeks": ["indeks"]}
R = {"TextRank": "Tanpa kunci tamu, basis data bisa menyimpan baris yang kehilangan induknya. Indeks membuat pencarian baris di tabel basis data menjadi cepat.", "ringkasanku": "Basis data menyimpan data dalam tabel. Kunci utama membedakan baris, kunci tamu menghubungkan tabel, dan indeks mempercepat pencarian.", "dua kalimat pertama": "Basis data menyimpan data dalam tabel yang saling terhubung. Kunci utama membedakan setiap baris di dalam tabel."}
for n, t in R.items(): k = set(re.findall(r"[a-z]+", t.lower())); print(f"{n:<20}: {len(t.split())} kata, gagasan:", [g for g, w in gagasan.items() if set(w) <= k])`,
      keluaran: `TextRank            : 21 kata, gagasan: ['basis data menyimpan tabel', 'kunci tamu', 'indeks']
ringkasanku         : 18 kata, gagasan: ['basis data menyimpan tabel', 'kunci utama', 'kunci tamu', 'indeks']
dua kalimat pertama : 17 kata, gagasan: ['basis data menyimpan tabel', 'kunci utama']`,
      catatan: `**Ada satu kelemahan pada pemeriksaan ini:** TextRank dianggap memuat "basis data menyimpan tabel" hanya karena kedua katanya ada, padahal maksudnya lain. Menghitung kata bukan memeriksa makna.

**Yang benar dari TextRank:** ia tidak pernah mengarang, dan dengan tepat membuang kalimat tentang kopi. Ringkasan buatan model bahasa lebih enak dibaca, tetapi setiap kalimatnya perlu dicocokkan dengan aslinya.`
    }
  ]
});

TOPICS.push({
  id: 'teks-model-bahasa',
  judul: 'N-gram, Kelas Kata & Menilai Teks (BLEU, ROUGE)',
  kategori: 'teks',
  tag: [
    'n-gram',
    'model bahasa',
    'perplexity',
    'POS tagging',
    'Viterbi',
    'BLEU',
    'ROUGE',
    'koreksi ejaan',
    'relasi'
  ],
  ringkas: 'Menebak kata berikutnya, menandai kelas kata, dan mengukur apakah kalimat buatan mesin mendekati buatan manusia.',
  fungsi: `**Dasar yang membuat model bahasa besar terasa masuk akal.**

Papan ketikmu menebak kata berikutnya. Itu pekerjaan yang sama dengan yang dilakukan ChatGPT atau Claude, hanya konteksnya jauh lebih pendek.

Terpakai di:

- **Papan ketik ponsel** — saran kata dan perbaikan salah ketik
- **Pengenalan suara** — memilih kalimat yang wajar dari bunyi yang mirip
- **Menilai penerjemah dan peringkas** — BLEU dan ROUGE ada di hampir semua makalah NLP`,
  feynman: {
    inti: `**N-gram**: temanmu selalu menyelesaikan kalimatmu. "Selamat..." ia menjawab "pagi". Ia tidak paham artinya, hanya pernah mendengar pasangan itu ribuan kali.

**Kelas kata**: "Bisa" di "ular itu punya bisa" dan "aku bisa" tulisannya sama. Kamu tahu bedanya dari **tetangganya**.

**BLEU**: guru memeriksa terjemahanmu dengan menghitung berapa potongan kata yang juga ada di kunci jawaban.

**ROUGE**: kebalikannya. Berapa banyak isi kunci jawaban yang berhasil kamu sebut?`,
    istilah: [
      {
        awam: 'dua kata berurutan',
        teknis: 'bigram'
      },
      {
        awam: 'seberapa kaget model',
        teknis: 'perplexity'
      },
      {
        awam: 'memberi sedikit peluang pada yang belum pernah',
        teknis: 'smoothing'
      },
      {
        awam: 'bisa sebagai racun atau dapat',
        teknis: 'ambiguitas kelas kata'
      },
      {
        awam: 'ketepatan terhadap kunci',
        teknis: 'BLEU'
      },
      {
        awam: 'kelengkapan terhadap kunci',
        teknis: 'ROUGE'
      }
    ],
    uji: [
      'Kenapa satu bigram yang belum pernah muncul membuat peluang seluruh kalimat menjadi nol?',
      'Kenapa BLEU memotong hitungan kata yang diulang-ulang?',
      'Apa yang tidak bisa diukur oleh BLEU maupun ROUGE?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung peluang bigram dengan tangan, dan menghitung BLEU serta ROUGE untuk satu kalimat.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung bigram',
        isi: 'Dari tiga kalimat pendek, buat tabel pasangan kata. Tambahkan tanda awal dan akhir.'
      },
      {
        judul: 'Hitung peluang satu kalimat',
        isi: 'Kalikan. Lalu masukkan kata yang belum pernah muncul.'
      },
      {
        judul: 'Tambahkan Laplace',
        isi: 'Tambah satu ke setiap hitungan.'
      },
      {
        judul: 'Tandai kelas kata',
        isi: 'Pakai Viterbi. Bandingkan dengan memilih kelas tersering untuk tiap kata.'
      },
      {
        judul: 'Hitung BLEU dan ROUGE',
        isi: 'Beri kalimat curang "saya saya saya saya".'
      },
      {
        judul: 'Betulkan salah ketik',
        isi: 'Cari kata kamus terdekat, lalu pilih yang paling cocok dengan kata sebelumnya.'
      }
    ],
    cek: [
      'Peluang semua lanjutan satu kata berjumlah 1',
      'Kalimat curang mendapat BLEU rendah',
      '"bisa" mendapat dua kelas berbeda di dua kalimat'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Bigram**

\`P(kata | sebelumnya) = hitung(sebelumnya, kata) / hitung(sebelumnya)\`

Dengan Laplace: tambah 1 di atas, tambah ukuran kosakata V di bawah. Cara yang lebih baik: *backoff* dan **Kneser-Ney**.

**Perplexity** = 2 pangkat rata-rata "kejutan" per kata. Angka 20 berarti model seolah memilih di antara 20 kata yang sama mungkinnya. Makin kecil makin baik, dan harus dihitung pada teks yang **belum** dilihat.

**Dari n-gram ke transformer**

| | Konteks | Masalah |
|---|---|---|
| Bigram | 1 kata | lupa segalanya |
| 5-gram | 4 kata | tabelnya raksasa dan kosong |
| RNN/LSTM | bertahap | lambat dan memudar |
| Transformer | ribuan token | mahal |

**Penandaan kelas kata** dengan HMM: peluang kelas berikutnya (transisi) dikali peluang kata di kelas itu (emisi). Viterbi mencari urutan terbaik.

**Menilai**

- **BLEU**: ketepatan n-gram (dipotong), rata-rata geometrik, dikali hukuman kalau terlalu pendek
- **ROUGE-N**: kelengkapan n-gram. **ROUGE-L**: urutan bersama terpanjang.
- **BERTScore**: membandingkan makna lewat vektor

Keduanya tidak tahu makna. "Dia **tidak** datang" dan "dia datang" hampir sama di mata BLEU.

**Ekstraksi relasi**: dari "Budi bekerja di Toko Maju" menjadi (Budi, bekerja_di, Toko Maju). Caranya: pola tulisan tangan, pengklasifikasi, atau model bahasa besar dengan keluaran terstruktur.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from collections import Counter

def tepat(calon, rujukan, potong):
    c, r = Counter(calon.split()), Counter(rujukan.split())
    cocok = sum(min(n, r[k]) if potong else n * (k in r) for k, n in c.items())
    return cocok, sum(c.values())

print("tanpa dipotong:", tepat("saya saya saya saya", "saya pergi ke pasar", False))
print("dipotong      :", tepat("saya saya saya saya", "saya pergi ke pasar", True))`,
      penjelasan: `Tanpa pemotongan, kalimat kosong makna itu mendapat nilai sempurna: setiap katanya memang ada di kunci.

Pemotongan membatasi setiap kata sebanyak kemunculannya di kunci. "Saya" hanya ada satu kali, jadi hanya satu yang dihitung.

Pelajaran umumnya: setiap ukuran otomatis bisa diakali. Selalu baca beberapa hasilnya dengan mata.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
from collections import Counter, defaultdict
random.seed(2)

# ---------- 1. Bigram ----------
KORPUS = """saya makan nasi goreng
saya makan mi goreng
saya minum teh hangat
ibu makan nasi hangat
ibu minum kopi hangat
adik makan mi hangat""".split("\n")
bi, uni = defaultdict(Counter), Counter()
for k in KORPUS:
    w = ["<s>"] + k.split() + ["</s>"]
    for a, b in zip(w, w[1:]):
        bi[a][b] += 1; uni[a] += 1
V = len({w for k in KORPUS for w in k.split()} | {"</s>"})
def peluang(kal, laplace):
    w, p = ["<s>"] + kal.split() + ["</s>"], 1.0
    for a, b in zip(w, w[1:]):
        p *= (bi[a][b] + laplace) / (uni[a] + laplace * V) if uni[a] + laplace else 0
    return p, p ** (-1 / (len(w) - 1)) if p else math.inf
print("== Peluang dan perplexity ==")
for kal in ("adik makan nasi goreng", "adik minum teh hangat", "goreng nasi makan adik"):
    print("%-24s tanpa: %.4f   Laplace: %.6f  perplexity %.1f" % ((kal, peluang(kal, 0)[0]) + peluang(kal, 1)))
def lanjut():
    w = "<s>"; hasil = []
    while True:
        w = random.choices(list(bi[w]), bi[w].values())[0]
        if w == "</s>": return " ".join(hasil)
        hasil.append(w)
print("buatan mesin:", [lanjut() for _ in range(3)])

# ---------- 2. Kelas kata dengan Viterbi ----------
LATIH = """ular/N punya/V bisa/N berbahaya/A
aku/N bisa/M makan/V
ibu/N bisa/M minum/V kopi/N
adik/N bisa/M makan/V nasi/N
kobra/N punya/V bisa/N""".split("\n")
tr, em, jml = defaultdict(Counter), defaultdict(Counter), Counter()
for k in LATIH:
    p = "S"
    for x in k.split():
        w, t = x.split("/"); tr[p][t] += 1; em[t][w] += 1; jml[t] += 1; p = t
def viterbi(kal):
    KELAS = list(jml)
    f = lambda a, t: (tr[a][t] + 0.1) / (sum(tr[a].values()) + 0.1 * len(KELAS))
    e = lambda t, w: (em[t][w] + 0.01) / (jml[t] + 1)
    jalur = {t: (f("S", t) * e(t, kal[0]), [t]) for t in KELAS}
    for w in kal[1:]:
        jalur = {t: max((p * f(a, t) * e(t, w), j + [t]) for a, (p, j) in jalur.items()) for t in KELAS}
    return max(jalur.values())[1]
print("\n== Kelas kata (N benda, V kerja, M modal, A sifat) ==")
for k in ("kobra punya bisa berbahaya", "adik bisa minum kopi"):
    print(" ".join(w + "/" + t for w, t in zip(k.split(), viterbi(k.split()))))

# ---------- 3. BLEU-2 dan ROUGE-1 ----------
def ngram(k, n):
    w = k.split(); return Counter(tuple(w[i:i + n]) for i in range(len(w) - n + 1))
def bleu2(c, r):
    p = [sum((ngram(c, n) & ngram(r, n)).values()) / max(1, sum(ngram(c, n).values())) for n in (1, 2)]
    pendek = min(1, math.exp(1 - len(r.split()) / len(c.split())))
    return pendek * math.sqrt(p[0] * p[1])
def rouge1(c, r):
    return sum((ngram(c, 1) & ngram(r, 1)).values()) / len(r.split())
KUNCI = "dia tidak datang ke rapat pagi ini"
print("\n== Kunci:", KUNCI, "==")
for c in ("dia tidak datang ke rapat pagi ini", "dia datang ke rapat pagi ini", "pagi ini ia absen dari pertemuan", "rapat pagi"):
    print("%-36s BLEU-2 %.2f  ROUGE-1 %.2f" % (c, bleu2(c, KUNCI), rouge1(c, KUNCI)))`
  },
  output: `== Peluang dan perplexity ==
adik makan nasi goreng   tanpa: 0.0417   Laplace: 0.000098  perplexity 6.3
adik minum teh hangat    tanpa: 0.0000   Laplace: 0.000059  perplexity 7.0
goreng nasi makan adik   tanpa: 0.0000   Laplace: 0.000001  perplexity 14.9
buatan mesin: ['adik makan nasi goreng', 'ibu minum teh hangat', 'ibu makan nasi goreng']

== Kelas kata (N benda, V kerja, M modal, A sifat) ==
kobra/N punya/V bisa/N berbahaya/A
adik/N bisa/M minum/V kopi/N

== Kunci: dia tidak datang ke rapat pagi ini ==
dia tidak datang ke rapat pagi ini   BLEU-2 1.00  ROUGE-1 1.00
dia datang ke rapat pagi ini         BLEU-2 0.76  ROUGE-1 0.86
pagi ini ia absen dari pertemuan     BLEU-2 0.22  ROUGE-1 0.29
rapat pagi                           BLEU-2 0.08  ROUGE-1 0.29`,
  proyek: [
    {
      nama: 'Dua kalimat yang artinya berlawanan (percobaan untuk catatan ini)',
      isi: `Aku membandingkan empat jawaban terhadap satu kunci. Kalimat yang **menghilangkan** kata "tidak" mendapat nilai tinggi, padahal artinya terbalik. Kalimat yang artinya tepat tetapi memakai kata lain mendapat nilai rendah.

Aku dulu mengira skor BLEU mengukur benar-salahnya terjemahan. Ternyata ia hanya mengukur kemiripan kata. Untuk tugas NLP nanti, aku akan selalu menyertakan contoh kalimat, bukan angka saja.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menghitung perplexity pada teks latih.',
      kenapa: 'Model sudah menghafalnya, sehingga angkanya selalu bagus.',
      benar: 'Pakai teks yang dipisahkan sejak awal.'
    },
    {
      salah: 'Membuang tanda awal dan akhir kalimat.',
      kenapa: 'Model tidak tahu kata apa yang wajar membuka kalimat, dan kapan harus berhenti.',
      benar: 'Sisipkan tanda awal dan akhir di setiap kalimat.'
    },
    {
      salah: 'Membandingkan BLEU dari dua makalah dengan data atau tokenisasi berbeda.',
      kenapa: 'Perbedaan cara memecah kata saja sudah mengubah nilainya.',
      benar: 'Bandingkan hanya pada data dan alat hitung yang sama, misalnya sacreBLEU.'
    }
  ],
  analogi: `**N-gram** seperti main sambung kata: hanya mendengar satu kata terakhir. Kalimatnya lancar per potong, tetapi ceritanya ke mana-mana.

**BLEU** seperti guru yang mencocokkan kata tanpa membaca. Murid yang menulis ulang dengan kalimatnya sendiri rugi, dan murid yang lupa menulis "tidak" malah untung.`,
  latihan: [
    'Hitung P(goreng | nasi) dari korpus di atas, tanpa dan dengan Laplace.',
    'Buat trigram dari korpus yang sama. Apa untung dan ruginya?',
    'Tulis satu contoh kalimat dengan kata "bulan" yang berkelas sama tetapi bermakna beda. Bisakah penanda kelas kata membedakannya?',
    'Hitung ROUGE-L untuk kunci dan jawaban kedua di atas.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung berapa kali "nasi" muncul, dan berapa di antaranya diikuti "goreng". Kosakatanya 12, termasuk tanda akhir kalimat.',
      jawab: `"nasi" muncul dua kali: "nasi goreng" dan "nasi hangat".

- **Tanpa Laplace:** 1 / 2 = **0,50**
- **Dengan Laplace:** (1 + 1) / (2 + 12) = 2 / 14 = **0,143**`,
      bahasa: 'python',
      kode: `from collections import Counter
K = ["saya makan nasi goreng", "saya makan mi goreng", "saya minum teh hangat", "ibu makan nasi hangat", "ibu minum kopi hangat", "adik makan mi hangat"]
dua = Counter(p for k in K for w in [["<s>"] + k.split() + ["</s>"]] for p in zip(w, w[1:])); satu = Counter()
for (a, _), n in dua.items(): satu[a] += n
V = len({w for k in K for w in k.split()} | {"</s>"}); print("kosakata", V)
for w in ("goreng", "hangat", "teh"): print(f"P({w} | nasi) = {dua['nasi', w]}/{satu['nasi']} tanpa, {(dua['nasi', w] + 1) / (satu['nasi'] + V):.3f} dengan Laplace, {(dua['nasi', w] + .1) / (satu['nasi'] + .1 * V):.3f} dengan tambah 0,1")`,
      keluaran: `kosakata 12
P(goreng | nasi) = 1/2 tanpa, 0.143 dengan Laplace, 0.344 dengan tambah 0,1
P(hangat | nasi) = 1/2 tanpa, 0.143 dengan Laplace, 0.344 dengan tambah 0,1
P(teh | nasi) = 0/2 tanpa, 0.071 dengan Laplace, 0.031 dengan tambah 0,1`,
      catatan: `**Laplace terlalu dermawan di sini.** Sebelas dari dua belas kata mendapat satu hitungan cuma-cuma, sehingga yang benar-benar pernah terlihat turun dari 50% ke 14%.

**Menambah 0,1 lebih masuk akal** untuk data sekecil ini. Kneser-Ney lebih baik lagi, karena ia melihat berapa **macam** kata yang bisa mendahului "goreng".`
    },
    {
      petunjuk: 'Pakai dua kata sebelumnya sebagai konteks. Berapa kali setiap konteks itu pernah muncul?',
      bahasa: 'python',
      kode: `import random
from collections import Counter, defaultdict
K = ["saya makan nasi goreng", "saya makan mi goreng", "saya minum teh hangat", "ibu makan nasi hangat", "ibu minum kopi hangat", "adik makan mi hangat"]
def latih(n):
    m = defaultdict(Counter)
    for k in K:
        w = ["<s>"] * (n - 1) + k.split() + ["</s>"]
        for i in range(n - 1, len(w)): m[tuple(w[i - n + 1:i])][w[i]] += 1
    return m
def buat(m, n, r):
    w = ["<s>"] * (n - 1)
    while w[-1] != "</s>": c = m[tuple(w[len(w) - n + 1:])]; w.append(r.choices(list(c), c.values())[0])
    return " ".join(w[n - 1:-1])
for n in (2, 3, 4):
    m = latih(n); r = random.Random(1); h = {buat(m, n, r) for _ in range(500)}
    print(f"{n}-gram: {len(m)} konteks, {sum(len(c) == 1 for c in m.values())} di antaranya hanya punya satu lanjutan | {len(h)} kalimat berbeda, {len(h - set(K))} di antaranya baru")
m = latih(3); print("setelah 'saya makan':", dict(m["saya", "makan"])); print("setelah 'adik minum':", dict(m.get(("adik", "minum"), {})) or "belum pernah terlihat")`,
      keluaran: `2-gram: 12 konteks, 5 di antaranya hanya punya satu lanjutan | 16 kalimat berbeda, 10 di antaranya baru
3-gram: 19 konteks, 13 di antaranya hanya punya satu lanjutan | 10 kalimat berbeda, 4 di antaranya baru
4-gram: 21 konteks, 17 di antaranya hanya punya satu lanjutan | 6 kalimat berbeda, 0 di antaranya baru
setelah 'saya makan': {'nasi': 1, 'mi': 1}
setelah 'adik minum': belum pernah terlihat`,
      catatan: `**Untungnya:** lebih tepat. Setelah "saya makan", hanya "nasi" dan "mi" yang mungkin.

**Ruginya:**

- Banyak konteks yang tidak pernah terlihat, seperti "adik minum"
- Hampir semua konteks hanya punya satu lanjutan, jadi modelnya **menghafal**. Makin besar n, makin sedikit kalimat baru yang bisa dibuatnya

**Jalan tengahnya: backoff.** Coba trigram dulu. Kalau konteksnya belum pernah ada, mundur ke bigram, lalu ke unigram.`
    },
    {
      petunjuk: '"Bulan" bisa berarti benda langit atau satuan waktu. Apa kelas katanya di kedua kalimat?',
      jawab: `- "**Bulan** bersinar terang malam ini." (benda langit)
- "Gajiku habis di akhir **bulan**." (satuan waktu)

**Keduanya kata benda (N).** Jadi penanda kelas kata **tidak bisa** membedakannya. Ia memang tidak dirancang untuk itu.

**Bandingkan dengan "bisa":** racun adalah kata benda, mampu adalah kata bantu. Di situ penanda kelas kata menolong, karena kelasnya berbeda.

**Yang dibutuhkan: penentuan makna kata** (*word sense disambiguation*). Cara paling sederhana: hitung kata di sekitarnya yang cocok dengan penjelasan setiap makna.`,
      bahasa: 'python',
      kode: `import re
MAKNA = {"benda langit": "langit malam bersinar purnama bintang terang gerhana matahari", "satuan waktu": "gaji akhir awal tahun minggu tanggal hari bayar lalu depan"}
def makna(s):
    k = set(re.sub(r"(ku|mu|nya)$", "", w) for w in re.findall(r"[a-z]+", s.lower())); n = {m: len(k & set(t.split())) for m, t in MAKNA.items()}
    return max(n, key=n.get) if max(n.values()) else "tidak tahu", n
for s in ("Bulan bersinar terang malam ini", "Gajiku habis di akhir bulan", "Aku menunggu bulan"): print(f"{s:<33} -> {makna(s)}")`,
      keluaran: `Bulan bersinar terang malam ini   -> ('benda langit', {'benda langit': 3, 'satuan waktu': 0})
Gajiku habis di akhir bulan       -> ('satuan waktu', {'benda langit': 0, 'satuan waktu': 2})
Aku menunggu bulan                -> ('tidak tahu', {'benda langit': 0, 'satuan waktu': 0})`,
      catatan: '**Kalimat ketiga tidak bisa diputuskan,** bahkan oleh manusia, tanpa kalimat sebelumnya.'
    },
    {
      petunjuk: 'Cari urutan kata bersama yang terpanjang, tanpa harus bersebelahan. Lalu hitung presisi dan recall-nya.',
      jawab: `**Kunci:** dia tidak datang ke rapat pagi ini (7 kata)

**Jawaban kedua:** dia datang ke rapat pagi ini (6 kata)

Urutan bersama terpanjang: "dia datang ke rapat pagi ini" = **6 kata**

- Recall = 6 / 7 = 0,857
- Presisi = 6 / 6 = 1
- F1 = 2 × 1 × 0,857 / 1,857 = **0,92**`,
      bahasa: 'python',
      kode: `def lcs(a, b):
    D = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a):
        for j, y in enumerate(b): D[i + 1][j + 1] = D[i][j] + 1 if x == y else max(D[i][j + 1], D[i + 1][j])
    return D[-1][-1]
def rouge_l(c, r): c, r = c.split(), r.split(); n = lcs(c, r); p, q = n / len(c), n / len(r); return n, round(p, 2), round(q, 2), round(2 * p * q / (p + q), 2) if n else 0
K = "dia tidak datang ke rapat pagi ini"
for c in ("dia datang ke rapat pagi ini", "pagi ini dia tidak datang ke rapat", "pagi ini ia absen dari pertemuan"): print(f"{c:<37} (panjang, presisi, recall, F1) = {rouge_l(c, K)}")`,
      keluaran: `dia datang ke rapat pagi ini          (panjang, presisi, recall, F1) = (6, 1.0, 0.86, 0.92)
pagi ini dia tidak datang ke rapat    (panjang, presisi, recall, F1) = (5, 0.71, 0.71, 0.71)
pagi ini ia absen dari pertemuan      (panjang, presisi, recall, F1) = (2, 0.33, 0.29, 0.31)`,
      catatan: `**Nilai 0,92 untuk jawaban yang artinya terbalik.** Dan jawaban ketiga, yang artinya **benar**, mendapat nilai terendah.

**Karena itu angka ini dipakai untuk membandingkan sistem,** bukan untuk memutuskan apakah satu ringkasan benar. Untuk fakta penting, periksa hal lain: apakah kata ingkarnya sama, apakah angka dan namanya cocok.`
    }
  ]
});
