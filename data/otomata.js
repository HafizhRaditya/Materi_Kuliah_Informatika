/* ============================================================
   otomata.js — materi Teori Bahasa dan Otomata
   (IF21B01, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Hopcroft, Motwani & Ullman, Introduction to Automata
       Theory, Languages, and Computation
     - Sipser, Introduction to the Theory of Computation
     - Aho, Lam, Sethi & Ullman, Compilers
     - Thompson (1968), pencarian dengan regex
     - Turing (1936), On Computable Numbers

   Pemakaian regex untuk mengambil data dari teks sudah dibahas
   di Text Mining, jadi di sini tidak diulang; yang dibahas
   adalah mesin di baliknya.

   Semua contoh ditulis dengan Python murni (modul re hanya
   sebagai pembanding dan pemindai), dan isi `output` disalin
   dari hasil eksekusinya. Percobaan di "Dari Proyekku"
   dijalankan ulang untuk catatan ini memakai kode dan data
   tugas kuliah; percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Hierarki Chomsky, Bentuk Normal, Mealy & Moore
   - FIRST, FOLLOW, LL(1), LR & Kode Antara
   ============================================================ */

TOPICS.push({
  id: 'oto-dfa',
  judul: 'Automata Hingga (DFA) & Minimisasi',
  kategori: 'oto',
  tag: ['DFA', 'automata hingga', 'mesin keadaan', 'state machine', 'minimisasi', 'bahasa regular', 'diagram transisi'],
  ringkas: 'Mesin paling sederhana yang bisa mengenali pola: hanya punya beberapa keadaan, membaca satu simbol sekali, dan tidak menyimpan apa pun selain keadaannya saat ini.',

  fungsi: `**Memodelkan sistem yang tingkahnya bergantung pada keadaan sekarang dan masukan berikutnya.**

Terpakai di:

- **Layar aplikasi** — memuat, berhasil, gagal
- **Lampu lalu lintas, lift, mesin minuman** — pengendali sederhana
- **Protokol jaringan** — keadaan koneksi TCP
- **Pencarian teks cepat** — mencocokkan pola sambil lewat sekali`,

  feynman: {
    inti: `Pintu putar stasiun hanya mengenal dua keadaan: **terkunci** dan **terbuka**. Tempel kartu saat terkunci, ia terbuka. Dorong saat terbuka, orang lewat dan ia terkunci lagi. Dorong saat terkunci, tidak terjadi apa-apa.

Pintu itu tidak tahu siapa kamu, dan tidak tahu berapa orang yang sudah lewat. Yang ia ingat hanya keadaannya sekarang. Meski begitu, ia bekerja dengan benar seharian.

Itulah automata hingga: daftar keadaan, satu keadaan awal, dan aturan "kalau di sini lalu terjadi itu, pindah ke sana". Kekuatannya dari kesederhanaan itu, dan kelemahannya juga: ia **tidak bisa menghitung** tanpa batas.`,
    istilah: [
      { awam: 'daftar kemungkinan situasi mesin', teknis: 'himpunan keadaan (state)' },
      { awam: 'simbol yang boleh dibaca', teknis: 'abjad (alfabet)' },
      { awam: 'aturan pindah dari satu keadaan ke keadaan lain', teknis: 'fungsi transisi' },
      { awam: 'keadaan yang berarti "cocok"', teknis: 'keadaan terima (accepting state)' },
      { awam: 'semua string yang diterima mesin', teknis: 'bahasa yang dikenali' }
    ],
    uji: [
      'Kenapa tiga keadaan cukup untuk memeriksa kelipatan 3, seberapa pun panjang bilangannya?',
      'Kapan dua keadaan boleh digabung menjadi satu?',
      'Apa yang tidak bisa diingat oleh pintu putar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang DFA dari kalimat biasa, menggabungkan dua syarat, dan mengecilkannya.',
    alat: ['Kertas untuk diagram', 'Kamus transisi di Python', 'String uji pendek'],
    langkah: [
      { judul: 'Tanyakan apa yang harus diingat',
        isi: `Untuk kelipatan 3: sisa baginya. Setiap ingatan yang berbeda menjadi satu keadaan.` },
      { judul: 'Beri nama keadaan menurut artinya',
        isi: `"sisa 1" lebih jelas daripada q1.` },
      { judul: 'Isi semua transisi',
        isi: `Setiap keadaan harus punya tujuan untuk setiap simbol, termasuk ke keadaan gagal.` },
      { judul: 'Uji semua string pendek',
        isi: `Bandingkan dengan cara biasa untuk semua string sampai panjang tertentu.` },
      { judul: 'Kecilkan',
        isi: `Gabungkan keadaan yang tidak bisa dibedakan oleh masukan apa pun.` }
    ],
    cek: [
      'Setiap keadaan punya arti dalam satu kalimat',
      'Semua pasangan keadaan-simbol punya tujuan',
      'String kosong ikut diuji',
      'Tidak ada keadaan yang tak terjangkau'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga keadaan yang memeriksa bilangan sepanjang apa pun',

  konsep: `
**Lima bagian DFA**

(Q, Σ, δ, q0, F): himpunan keadaan, abjad, fungsi transisi, keadaan awal, dan himpunan keadaan terima. *Deterministik* berarti untuk setiap keadaan dan simbol, tujuannya tepat satu.

**Kelipatan 3**

Membaca satu bit b di belakang bilangan n menghasilkan 2n + b. Jadi sisa baginya berpindah dari s ke (2s + b) mod 3. Bilangannya sendiri tidak perlu disimpan.

**Menggabungkan syarat**

Jalankan dua DFA bersamaan; keadaannya adalah **pasangan**. Untuk DAN, keduanya harus terima. Untuk ATAU, salah satu. Untuk BUKAN, balik keadaan terimanya. Karena itu bahasa regular tertutup terhadap ketiga operasi ini.

**Minimisasi**

- Mulai dengan dua kelompok: terima dan bukan
- Pecah kelompok yang anggotanya pindah ke kelompok berbeda
- Ulangi sampai tidak ada yang pecah

Hasilnya DFA terkecil, dan bentuknya **unik**. Jadi dua DFA mengenali bahasa yang sama tepat ketika bentuk kecilnya sama. Itu cara memeriksa apakah dua mesin setara.

**Mesin dengan keluaran**

Mesin **Moore** mengeluarkan sesuatu di setiap keadaan, mesin **Mealy** di setiap transisi. Pengendali perangkat dan layar aplikasi biasanya berbentuk ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`kelipatan3 = DFA(0, {0}, {(s, b): (2 * s + int(b)) % 3
                          for s in range(3) for b in "01"})

# keadaan gabungan adalah pasangan
t = (a.pindah[p, c], b.pindah[q, c])`,
      penjelasan: `
**Bagian 1**: angka 1001 (sembilan) melewati keadaan 0, 1, 2, 1, 0 dan berakhir di keadaan terima. Tidak ada kesalahan untuk 0 sampai 9999.

**Bagian 2**: dua mesin dengan 2 dan 3 keadaan digabung menjadi 6. Hasilnya cocok dengan pemeriksaan biasa pada semua 2.047 string biner sampai panjang 10.

**Bagian 3**: mesin yang ditulis boros punya 6 keadaan, tetapi hanya ada tiga situasi yang sungguh berbeda: belum ada apa-apa, baru saja melihat 1, dan sudah menemukan 11. Keadaan d, e, dan f bisa disatukan karena begitu sampai di sana tidak ada masukan yang mengubah nasibnya.

**Bagian 4**: 100.002 huruf dibaca, dan yang diingat tetap satu keadaan. Karena itu DFA cocok untuk data yang mengalir tanpa henti.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# DFA: mesin dengan ingatan terbatas, dan cara
# mengecilkannya.
# ============================================
from itertools import product


class DFA:
    def __init__(self, awal, terima, pindah):
        self.awal, self.terima, self.pindah = awal, terima, pindah

    def jalan(self, teks):
        q, jejak = self.awal, [self.awal]
        for c in teks:
            q = self.pindah.get((q, c))
            jejak.append(q)
            if q is None:
                break
        return q in self.terima, jejak


kelipatan3 = DFA(0, {0}, {(s, b): (2 * s + int(b)) % 3
                          for s in range(3) for b in "01"})
print("1) Bilangan biner kelipatan 3, tiga keadaan")
for t in ("110", "111", "1001"):
    ok, j = kelipatan3.jalan(t)
    print(f"  {t:>5} = {int(t, 2)}: jejak {j} ->"
          f" {'terima' if ok else 'tolak'}")
salah = sum(kelipatan3.jalan(bin(i)[2:])[0] != (i % 3 == 0)
            for i in range(10000))
print(f"  salah pada 0..9999: {salah}")

print("\n2) Dua syarat sekaligus: genap angka 1 DAN berakhiran 01")
genap = DFA("G", {"G"}, {("G", "0"): "G", ("G", "1"): "J",
                         ("J", "0"): "J", ("J", "1"): "G"})
akhir = DFA("-", {"01"}, {("-", "0"): "0", ("-", "1"): "-",
                          ("0", "0"): "0", ("0", "1"): "01",
                          ("01", "0"): "0", ("01", "1"): "-"})


def silang(a, b):
    P, antre, lihat = {}, [(a.awal, b.awal)], {(a.awal, b.awal)}
    for p, q in antre:
        for c in "01":
            t = (a.pindah[p, c], b.pindah[q, c])
            P[(p, q), c] = t
            if t not in lihat:
                lihat.add(t)
                antre.append(t)
    return DFA((a.awal, b.awal), {s for s in antre if s[0] in a.terima
                                  and s[1] in b.terima}, P), antre


d, S = silang(genap, akhir)
print(f"  keadaan: 2 x 3 = {len(S)}")
ok = all(d.jalan(t)[0] == (t.count("1") % 2 == 0 and t.endswith("01"))
         for n in range(11) for t in map("".join, product("01", repeat=n)))
print("  benar untuk semua 2.047 string sampai panjang 10:", ok)


def kecilkan(d, S):
    """Pecah kelompok sampai anggotanya tak terbedakan."""
    k = {s: int(s in d.terima) for s in S}
    while True:
        ciri = {s: (k[s], *(k[d.pindah[s, c]] for c in "01")) for s in S}
        nomor = {c: i for i, c in enumerate(sorted(set(ciri.values())))}
        baru = {s: nomor[ciri[s]] for s in S}
        if len(set(baru.values())) == len(set(k.values())):
            return baru
        k = baru


print("\n3) Mengecilkan: 'memuat 11' yang ditulis boros")
boros = DFA("a", {"d", "e", "f"}, {
    ("a", "0"): "b", ("a", "1"): "c", ("b", "0"): "a", ("b", "1"): "c",
    ("c", "0"): "b", ("c", "1"): "d", ("d", "0"): "e", ("d", "1"): "f",
    ("e", "0"): "e", ("e", "1"): "f", ("f", "0"): "d", ("f", "1"): "f"})
k = kecilkan(boros, "abcdef")
grup = {}
for s in "abcdef":
    grup.setdefault(k[s], []).append(s)
print(f"  6 keadaan -> {len(grup)}: {list(grup.values())}")

print("\n4) Dari sudut pandang program: tanpa menyimpan masukan")
teks = "10" * 50000 + "11"
q = "a"
for c in teks:
    q = boros.pindah[q, c]
print(f"  {len(teks)} huruf dibaca, ingatan: satu keadaan ('{q}')")`
  },

  output: `1) Bilangan biner kelipatan 3, tiga keadaan
    110 = 6: jejak [0, 1, 0, 0] -> terima
    111 = 7: jejak [0, 1, 0, 1] -> tolak
   1001 = 9: jejak [0, 1, 2, 1, 0] -> terima
  salah pada 0..9999: 0

2) Dua syarat sekaligus: genap angka 1 DAN berakhiran 01
  keadaan: 2 x 3 = 6
  benar untuk semua 2.047 string sampai panjang 10: True

3) Mengecilkan: 'memuat 11' yang ditulis boros
  6 keadaan -> 3: [['a', 'b'], ['c'], ['d', 'e', 'f']]

4) Dari sudut pandang program: tanpa menyimpan masukan
  100002 huruf dibaca, ingatan: satu keadaan ('d')`,

  proyek: [
    {
      nama: 'Empat keadaan layar, dan jawaban yang datang terlambat (Pemrograman Mobile)',
      isi: `Di praktikum Android, layar daftar datanya punya keadaan yang ditulis tegas: memuat, berhasil, gagal. Di aplikasi cuaca Flutter ada lima: awal, memuat, berhasil, kosong, galat. Keduanya persis himpunan keadaan DFA, dan \`sealed interface\` atau \`enum\` membuat keadaan lain **mustahil** ditulis.

Tetapi ada satu hal yang tidak tampak di diagram sederhananya. Kalau pengguna mencari kota pertama lalu cepat-cepat mencari kota kedua, ada **dua** jawaban di perjalanan. Keadaan "memuat" tidak mengatakan jawaban mana yang ditunggu.

Aplikasi cuacanya menyimpan nomor permintaan terakhir dan membuang jawaban yang nomornya lama. Untuk catatan ini kubangkitkan semua kemungkinan hasil dan urutan kedatangannya:

| Permintaan | Tanpa nomor | Dengan nomor |
|---|---|---|
| 2 | salah 9 dari 18 | 0 dari 18 |
| 3 | salah 108 dari 162 | 0 dari 162 |

"Salah" berarti layar akhirnya menampilkan jawaban permintaan lama. Di dunia nyata peluangnya jauh lebih kecil karena jawaban biasanya datang berurutan, dan justru itu yang membuatnya sulit ditemukan saat uji coba.

Pelajarannya: keadaannya sudah rapi, tetapi **ingatannya kurang satu**. Di praktikum Android belum ada penjagaan itu, jadi tombol muat ulang yang ditekan dua kali bisa mengalami hal yang sama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat keadaan untuk setiap masukan yang mungkin.',
      kenapa: 'Jumlahnya meledak, padahal banyak yang bernasib sama.',
      benar: 'Buat keadaan untuk apa yang perlu diingat saja.'
    },
    {
      salah: 'Lupa transisi untuk simbol yang tidak diharapkan.',
      kenapa: 'Mesinnya macet atau salah terima.',
      benar: 'Tambahkan keadaan gagal yang tidak bisa ditinggalkan.'
    },
    {
      salah: 'Memakai beberapa boolean untuk keadaan layar.',
      kenapa: 'Memuat dan gagal bisa benar bersamaan.',
      benar: 'Pakai satu enum atau sealed class.'
    },
    {
      salah: 'Menganggap keadaan terima berarti berhenti.',
      kenapa: 'Mesin baru diputuskan setelah masukannya habis.',
      benar: 'Periksa keadaan di akhir, bukan di tengah.'
    }
  ],

  analogi: `Bayangkan **permainan ular tangga** tanpa catatan.

Untuk melanjutkan permainan, kamu hanya perlu tahu bidakmu ada di petak mana. Bagaimana bidak itu sampai di sana, lewat tangga atau ular, tidak mengubah langkah berikutnya. Petak adalah keadaan, dadu adalah masukan. Dua petak yang nasibnya **selalu sama** untuk semua lemparan sebenarnya bisa digambar sebagai satu petak.`,

  latihan: [
    'Rancang DFA untuk bilangan biner kelipatan 5. Berapa keadaannya?',
    'Gabungkan "genap angka 1" ATAU "berakhiran 01". Apa yang berubah dari programnya?',
    'Gambarkan keadaan layar login: kosong, mengirim, berhasil, gagal. Transisi mana yang harus dilarang?',
    'Tulis DFA untuk mengenali komentar satu baris yang diawali dua garis miring.'
  ]
});

TOPICS.push({
  id: 'oto-nfa-regex',
  judul: 'NFA, Regex & Bahaya Runut Balik',
  kategori: 'oto',
  tag: ['NFA', 'regular expression', 'konstruksi thompson', 'catastrophic backtracking', 'ReDoS', 'konstruksi himpunan bagian', 'regex'],
  ringkas: 'Bagaimana pola regex diubah menjadi mesin, kenapa menebak tidak menambah kemampuan, dan kenapa pola yang tampak wajar bisa membuat program macet.',

  fungsi: `**Mengubah pola yang mudah ditulis manusia menjadi mesin yang bisa dijalankan, dan menulis pola yang tidak bisa dibuat macet.**

Terpakai di:

- **grep, editor, bahasa pemrograman** — semuanya punya mesin regex
- **Validasi formulir** — surel, nomor telepon, kode
- **Pemindai kompilator** — mengenali angka, nama, dan operator
- **Keamanan web** — mencegah ReDoS`,

  feynman: {
    inti: `Kamu mencari pintu keluar di gedung bercabang. Cara pertama: pilih satu lorong, kalau buntu **kembali** dan coba lorong lain. Kalau lorongnya bercabang-cabang, kamu bisa menghabiskan seharian mengulang jalan yang sama.

Cara kedua: di setiap persimpangan, kirim **salinan dirimu** ke semua lorong sekaligus. Kalau dua salinan bertemu di ruangan yang sama, cukup satu yang lanjut. Banyaknya salinan tidak pernah melebihi banyaknya ruangan.

Keduanya menemukan pintu yang sama. Bedanya hanya terasa di gedung yang dirancang jahat, dan sayangnya banyak mesin regex memakai cara pertama.`,
    istilah: [
      { awam: 'mesin yang boleh punya beberapa pilihan', teknis: 'NFA (automata tak deterministik)' },
      { awam: 'pindah tanpa membaca apa pun', teknis: 'transisi epsilon' },
      { awam: 'satu keadaan DFA mewakili sekumpulan keadaan NFA', teknis: 'konstruksi himpunan bagian' },
      { awam: 'mencoba, gagal, lalu mundur', teknis: 'runut balik (backtracking)' },
      { awam: 'regex yang dibuat macet dengan masukan jahat', teknis: 'ReDoS' }
    ],
    uji: [
      'Kalau NFA boleh menebak, kenapa kemampuannya tidak lebih besar dari DFA?',
      'Kenapa pola (a+)+b lambat justru ketika tidak cocok?',
      'Fitur regex apa yang membuatnya tidak lagi "regular"?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan perjalanan dari regex ke NFA ke DFA, dan mengenali pola yang rawan macet.',
    alat: ['Python', 'Modul re untuk pembanding', 'String yang hampir cocok'],
    langkah: [
      { judul: 'Tulis polanya sesempit mungkin',
        isi: `Pakai kelas huruf yang jelas, bukan titik-bintang.` },
      { judul: 'Cari pengulangan di dalam pengulangan',
        isi: `(a+)+, (a*)*, atau (a+b?)+ adalah tanda bahaya.` },
      { judul: 'Tanyakan apakah satu teks bisa dibagi banyak cara',
        isi: `Kalau "aaaa" bisa dibagi menjadi grup dengan banyak cara, semuanya akan dicoba.` },
      { judul: 'Uji dengan masukan yang hampir cocok',
        isi: `Teks panjang yang gagal di huruf terakhir adalah kasus terburuknya.` },
      { judul: 'Batasi panjang masukan',
        isi: `Pagar terakhir kalau polanya tidak bisa diubah.` }
    ],
    cek: [
      'Tidak ada pengulangan bersarang yang tumpang tindih',
      'Diuji pada masukan panjang yang gagal',
      'Pola dijangkar di awal dan akhir kalau memvalidasi',
      'Panjang masukan dibatasi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari pola ke mesin, lalu ke jebakan',

  konsep: `
**Tiga bentuk, satu kemampuan**

Regex, NFA, dan DFA mengenali bahasa yang persis sama, yaitu bahasa regular (teorema Kleene).

- **Regex ke NFA** — konstruksi Thompson: satu potongan mesin kecil untuk setiap operator, disambung dengan transisi epsilon
- **NFA ke DFA** — setiap keadaan DFA adalah **himpunan** keadaan NFA yang mungkin sedang ditempati. Paling banyak 2^n himpunan
- **DFA ke regex** — hapus keadaan satu per satu

**Harga setiap bentuk**

| Bentuk | Ukuran untuk pola panjang m | Waktu untuk teks panjang n |
|---|---|---|
| NFA, disimulasikan | sebanding dengan m | m × n |
| DFA | bisa sampai 2^m | n |
| runut balik | sebanding dengan m | bisa 2^n |

**Kenapa runut balik masih dipakai**

Karena mendukung fitur di luar bahasa regular, misalnya **rujukan mundur** (mencocokkan teks yang sama dua kali) dan pemeriksaan ke depan. Regex di Python, JavaScript, Java, dan PHP memakai cara ini. RE2 dan regex bawaan Go tidak, dan karena itu tidak mendukung rujukan mundur.

**Menulis ulang pola yang rawan**

- (a+)+b menjadi a+b
- Kelompok yang dipisah pemisah wajib: kata(spasi kata)*, bukan (kata spasi?)*
- Tetapkan batas pengulangan, misalnya {1,20}
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Simulasi NFA: bawa semua kemungkinan sekaligus
for c in teks:
    kerja += len(S)
    S = tutup([huruf[q][1] for q in S
               if q in huruf and huruf[q][0] == c], eps)`,
      penjelasan: `
**Bagian 1**: tiga pola diubah menjadi NFA dan dibandingkan dengan modul re pada semua 255 string a-b sampai panjang 7. Tidak ada perbedaan.

**Bagian 2**: untuk pola "huruf ke-9 dari belakang adalah a", NFA hanya punya 77 keadaan, sedangkan DFA-nya 513. DFA harus mengingat 9 huruf terakhir, dan ada 2^9 = 512 kemungkinan. Kelebihan satu adalah keadaan awal yang belum digabung; minimisasi akan menghapusnya.

**Bagian 3**: untuk 20 huruf a yang diakhiri c, runut balik menghabiskan 1.048.575 langkah: setiap tambahan satu huruf menggandakannya. Simulasi NFA hanya 145.

**Bagian 4**: pola rujukan mundur mengenali "abab" sebagai ab yang diulang. Tidak ada DFA yang bisa melakukannya untuk panjang sembarang.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# NFA & regex: dari pola ke mesin, dan kenapa
# sebagian mesin regex bisa macet.
# ============================================
import re
from itertools import product


def ke_nfa(pola):
    """Regex -> NFA (Thompson). Operator: | * + ? ( )"""
    eps, huruf, n, i = {}, {}, 0, 0

    def baru():
        nonlocal n
        n += 1
        return n - 1

    def atau():
        nonlocal i
        a = urut()
        while i < len(pola) and pola[i] == "|":
            i += 1
            b, s, t = urut(), baru(), baru()
            eps[s] = [a[0], b[0]]
            eps.setdefault(a[1], []).append(t)
            eps.setdefault(b[1], []).append(t)
            a = (s, t)
        return a

    def urut():
        s = t = baru()
        while i < len(pola) and pola[i] not in "|)":
            a, b = ulang()
            eps.setdefault(t, []).append(a)
            t = b
        return s, t

    def ulang():
        nonlocal i
        if pola[i] == "(":
            i += 1
            a, b = atau()
        else:
            a, b = baru(), baru()
            huruf[a] = (pola[i], b)
        i += 1
        while i < len(pola) and pola[i] in "*+?":
            s, t = baru(), baru()
            eps[s] = [a] + ([t] if pola[i] != "+" else [])
            eps.setdefault(b, []).extend(
                [t] + ([a] if pola[i] != "?" else []))
            a, b = s, t
            i += 1
        return a, b
    s, t = atau()
    return s, t, eps, huruf, n


def tutup(S, eps):
    S, antre = set(S), list(S)
    while antre:
        for t in eps.get(antre.pop(), ()):
            if t not in S:
                S.add(t)
                antre.append(t)
    return frozenset(S)


def cocok(nfa, teks):
    s, t, eps, huruf, _ = nfa
    S, kerja = tutup([s], eps), 0
    for c in teks:
        kerja += len(S)
        S = tutup([huruf[q][1] for q in S
                   if q in huruf and huruf[q][0] == c], eps)
    return t in S, kerja


print("1) Pola -> NFA, dibandingkan dengan modul re")
for p in ("(a|b)*abb", "a+b?", "(ab|a)*b"):
    m = ke_nfa(p)
    beda = sum(cocok(m, t)[0] != bool(re.fullmatch(p, t))
               for n in range(8) for t in map("".join,
                                              product("ab", repeat=n)))
    print(f"  {p:<10}: {m[4]:2} keadaan, beda pada 255 string: {beda}")


def ke_dfa(nfa, abjad="ab"):
    s, t, eps, huruf, _ = nfa
    awal = tutup([s], eps)
    no, antre = {awal: 0}, [awal]
    for S in antre:
        for c in abjad:
            T = tutup([huruf[q][1] for q in S
                       if q in huruf and huruf[q][0] == c], eps)
            if T not in no:
                no[T] = len(no)
                antre.append(T)
    return len(no)


print("\n2) NFA -> DFA (konstruksi himpunan bagian)")
print("  (a|b)*abb:", ke_dfa(ke_nfa("(a|b)*abb")), "keadaan")
for n in (2, 4, 8):
    p = "(a|b)*a" + "(a|b)" * n
    m = ke_nfa(p)
    print(f"  huruf ke-{n + 1} dari belakang = a: NFA {m[4]:2},"
          f" DFA {ke_dfa(m)}")


def mundur(teks):
    """(a+)+b dengan runut balik, seperti banyak mesin regex."""
    langkah = 0

    def grup(i):
        nonlocal langkah
        j = i
        while j < len(teks) and teks[j] == "a":
            j += 1
        for k in range(j, i, -1):          # a+ serakah, lalu mundur
            langkah += 1
            if grup(k) or teks[k:k + 1] == "b":
                return True
        return False
    return grup(0), langkah


print("\n3) Pola (a+)+b pada 'aaa...c' (pasti tidak cocok)")
m = ke_nfa("(a+)+b")
for n in (5, 10, 15, 20):
    t = "a" * n + "c"
    print(f"  {n:2} huruf a: runut balik {mundur(t)[1]:8} langkah,"
          f" simulasi NFA {cocok(m, t)[1]:4}")

print("\n4) Bukan regular: rujukan mundur di modul re")
for t in ("abab", "abba"):
    print(f"  {t}: {bool(re.fullmatch(r'(.+)\1', t))}")`
  },

  output: `1) Pola -> NFA, dibandingkan dengan modul re
  (a|b)*abb : 17 keadaan, beda pada 255 string: 0
  a+b?      :  9 keadaan, beda pada 255 string: 0
  (ab|a)*b  : 15 keadaan, beda pada 255 string: 0

2) NFA -> DFA (konstruksi himpunan bagian)
  (a|b)*abb: 5 keadaan
  huruf ke-3 dari belakang = a: NFA 29, DFA 9
  huruf ke-5 dari belakang = a: NFA 45, DFA 33
  huruf ke-9 dari belakang = a: NFA 77, DFA 513

3) Pola (a+)+b pada 'aaa...c' (pasti tidak cocok)
   5 huruf a: runut balik       31 langkah, simulasi NFA   40
  10 huruf a: runut balik     1023 langkah, simulasi NFA   75
  15 huruf a: runut balik    32767 langkah, simulasi NFA  110
  20 huruf a: runut balik  1048575 langkah, simulasi NFA  145

4) Bukan regular: rujukan mundur di modul re
  abab: True
  abba: False`,

  proyek: [
    {
      nama: 'Regex penebal di situs ini, dan pola yang kuhindari (situs catatan kuliah)',
      isi: `Situs ini memakai regex untuk mengubah tanda bintang menjadi huruf tebal dan tanda petik balik menjadi kode. Karena berjalan di peramban pembaca untuk setiap paragraf, polanya tidak boleh bisa macet.

Untuk catatan ini kuuji dengan kasus terburuk: tanda pembuka yang tidak pernah ditutup, diikuti 16.000 huruf. Polanya selesai dalam **kurang dari 1 milidetik**. Sebabnya, di dalam pengulangannya setiap huruf hanya punya satu cara untuk dicocokkan.

Lalu kucoba pola yang sering muncul di tutorial untuk "beberapa kata dipisah spasi": \`^(\\w+\\s?)*$\`. Kelihatannya tidak berbahaya. Masukannya huruf a berderet dan satu tanda seru di akhir:

| Banyak huruf | Waktu di laptopku |
|---|---|
| 24 | 0,18 detik |
| 26 | 0,56 detik |
| 28 | 2,2 detik |

Setiap dua huruf menambah tiga sampai empat kali lipat. Karena spasinya boleh tidak ada, "aaaa" bisa dibagi menjadi grup dengan sangat banyak cara, dan semuanya dicoba.

Ditulis ulang menjadi \`^\\w+(\\s\\w+)*\\s?$\`, pola yang tujuannya sama itu selesai dalam setengah milidetik untuk **100.000** huruf. Bedanya hanya satu: pemisahnya kini wajib.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira regex selalu cepat karena polanya pendek.',
      kenapa: 'Pola sependek (a+)+b bisa eksponensial.',
      benar: 'Uji dengan masukan panjang yang hampir cocok.'
    },
    {
      salah: 'Memvalidasi tanpa jangkar.',
      kenapa: 'Pola angka akan menerima "abc123xyz" karena cocok di tengah.',
      benar: 'Pakai fullmatch, atau jangkar awal dan akhir.'
    },
    {
      salah: 'Memakai regex untuk struktur bersarang seperti HTML.',
      kenapa: 'Kedalaman tanpa batas di luar kemampuan bahasa regular.',
      benar: 'Pakai pengurai.'
    },
    {
      salah: 'Menganggap NFA mencoba secara acak.',
      kenapa: 'Tak deterministik berarti semua kemungkinan diperhitungkan.',
      benar: 'Bayangkan himpunan keadaan yang aktif bersamaan.'
    }
  ],

  analogi: `Bayangkan **mencari kunci yang jatuh** di jalan pulang.

Runut balik seperti satu orang yang berjalan ke satu arah, kembali, lalu mencoba arah lain, dan lupa mana yang sudah diperiksa. Simulasi NFA seperti satu regu yang menyebar, dengan kesepakatan: **setiap persimpangan cukup dijaga satu orang**. Regunya tidak pernah lebih besar dari banyaknya persimpangan, seberapa pun panjang jalannya.`,

  latihan: [
    'Gambar NFA untuk (a|b)*abb, lalu ubah menjadi DFA dengan tangan.',
    'Tambahkan operator titik (huruf apa saja) pada program.',
    'Kenapa (a|a)*b juga rawan, padahal tidak ada pengulangan bersarang?',
    'Cari satu regex di kodemu sendiri. Tulis masukan terburuknya dan ukur.'
  ]
});

TOPICS.push({
  id: 'oto-batas-regular',
  judul: 'Batas Bahasa Regular',
  kategori: 'oto',
  tag: ['pumping lemma', 'myhill-nerode', 'bahasa regular', 'kurung seimbang', 'palindrom', 'pembuktian', 'ingatan terbatas'],
  ringkas: 'Membuktikan bahwa sebuah pola tidak mungkin dikenali regex atau DFA mana pun, dan cara yang lebih jelas daripada menghafal pumping lemma.',

  fungsi: `**Mengetahui kapan regex pasti tidak cukup, supaya tidak menghabiskan waktu mencari pola yang tidak ada.**

Terpakai di:

- **Memilih alat** — regex atau pengurai?
- **HTML, JSON, kode program** — bersarang, jadi bukan regular
- **Merancang format data** — format yang regular lebih mudah dibaca mesin
- **Menghitung ukuran DFA terkecil** — dari banyaknya kelas`,

  feynman: {
    inti: `Penjaga konser harus memastikan jumlah orang yang masuk sama dengan yang keluar. Ia tidak membawa kertas dan hanya punya **sepuluh jari**. Untuk konser kecil, tidak masalah. Begitu orang kesebelas masuk, ia tidak bisa lagi membedakan sebelas dari sepuluh.

DFA punya masalah yang sama. Jarinya boleh sejuta, tetapi tetap terbatas. Selalu ada konser yang lebih besar, dan di situ **dua keadaan yang berbeda terpaksa dianggap sama**.

Jadi untuk membuktikan sebuah pola di luar jangkauan DFA, tunjukkan bahwa ada tak terhingga banyak situasi yang **harus** dibedakan.`,
    istilah: [
      { awam: 'dua awalan yang nasibnya sama untuk semua akhiran', teknis: 'ekuivalen (Myhill-Nerode)' },
      { awam: 'akhiran yang membuat nasibnya berbeda', teknis: 'akhiran pembeda' },
      { awam: 'bagian yang boleh diulang sesuka hati', teknis: 'bagian yang dipompa' },
      { awam: 'semua string cukup panjang punya bagian yang bisa diulang', teknis: 'pumping lemma' },
      { awam: 'bisa dikenali DFA', teknis: 'bahasa regular' }
    ],
    uji: [
      'Kenapa a^n b^n butuh keadaan tak terhingga banyak?',
      'Kenapa lolos pumping lemma belum membuktikan apa-apa?',
      'Kalau kedalaman kurungnya dibatasi paling banyak 10, apakah masih di luar jangkauan DFA?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuktikan sebuah bahasa tidak regular dengan himpunan pembeda, dan menghitung DFA terkecil untuk yang regular.',
    alat: ['Program penghitung kelas', 'Daftar awalan dan akhiran', 'Kertas'],
    langkah: [
      { judul: 'Tebak dulu dengan bertanya',
        isi: `Apa yang harus diingat setelah membaca separuhnya? Kalau jawabannya angka tanpa batas, kemungkinan besar tidak regular.` },
      { judul: 'Cari awalan yang tak terhingga banyaknya',
        isi: `Untuk a^n b^n: a, aa, aaa, dan seterusnya.` },
      { judul: 'Beri akhiran pembeda untuk setiap pasangan',
        isi: `Awalan a^i dan a^j dibedakan oleh b^i.` },
      { judul: 'Simpulkan',
        isi: `Keadaannya harus sebanyak awalannya, jadi tidak mungkin terhingga.` },
      { judul: 'Kalau kelasnya berhenti bertambah',
        isi: `Bahasanya regular, dan banyak kelas itu ukuran DFA terkecilnya.` }
    ],
    cek: [
      'Himpunan awalannya tak terhingga',
      'Setiap pasangan punya akhiran pembeda',
      'Arah pumping lemma tidak terbalik',
      'Batas kedalaman yang nyata ikut dipertimbangkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — banyak kelas yang berhenti, dan yang tidak',

  konsep: `
**Myhill-Nerode**

Dua awalan x dan y **ekuivalen** kalau untuk setiap akhiran z, xz dan yz sama-sama diterima atau sama-sama ditolak. Teoremanya:

- Banyak kelasnya **terhingga** tepat ketika bahasanya regular
- Banyak kelas itu = banyak keadaan DFA terkecil

Berbeda dengan pumping lemma, ini berlaku **dua arah**.

**Pumping lemma**

Kalau L regular, ada p sehingga setiap string w di L dengan panjang sedikitnya p bisa ditulis xyz, dengan panjang xy paling banyak p, y tidak kosong, dan xy^k z di L untuk semua k. Alasannya: DFA dengan p keadaan yang membaca p huruf pasti mengunjungi satu keadaan dua kali, dan putaran itu bisa diulang.

Pemakaiannya hanya untuk **menyangkal**: tunjukkan satu string yang tidak bisa dipompa dengan pembagian mana pun, untuk setiap p.

**Jalan pintas dengan ketertutupan**

Kalau L regular, maka irisannya dengan bahasa regular lain juga regular. Untuk bahasa "banyak a sama dengan banyak b", iriskan dengan a*b*: hasilnya a^n b^n, yang tidak regular. Jadi L juga tidak.

**Yang terbatas selalu regular**

Setiap bahasa dengan anggota terhingga adalah regular. Kurung seimbang dengan kedalaman paling banyak 10 cukup 12 keadaan: kedalaman 0 sampai 10, ditambah satu keadaan gagal.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def kelas(bahasa, abjad, maks):
    """Banyak awalan yang bisa dibedakan oleh suatu akhiran."""
    S = [t for n in range(maks + 1)
         for t in map("".join, product(abjad, repeat=n))]
    return len({tuple(bahasa(x + z) for z in S) for x in S})`,
      penjelasan: `
**Bagian 1**: dua bahasa pertama berhenti di 2 dan 4 kelas, dan itulah ukuran DFA terkecilnya. Tiga lainnya terus bertambah: a^n b^n dua kelas setiap tambahan panjang, kurung satu, sedangkan palindrom kira-kira **dua kali lipat**. Program hanya memeriksa sampai panjang 6, jadi angka ini petunjuk; buktinya tetap harus ditulis untuk semua panjang.

**Bagian 2**: "genap huruf a" bisa dipompa dengan mengulang "aa". Untuk a^n b^n dan palindrom, tidak ada satu pun pembagian yang berhasil.

**Bagian 3**: sebuah bahasa buatan yang **selalu** bisa dipompa, tetapi 8 awalannya semua terbedakan dan polanya berlanjut tanpa batas. Jadi ia tidak regular, dan pumping lemma tidak melihatnya. Myhill-Nerode melihatnya.

**Bagian 4**: satu penghitung sudah cukup untuk kurung. "())(" ditolak karena penghitungnya sempat negatif, walaupun akhirnya kembali ke nol.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Batas bahasa regular: Myhill-Nerode dan
# pumping lemma, diperiksa dengan program.
# ============================================
from itertools import product


def kelas(bahasa, abjad, maks):
    """Banyak awalan yang bisa dibedakan oleh suatu akhiran."""
    S = [t for n in range(maks + 1)
         for t in map("".join, product(abjad, repeat=n))]
    return len({tuple(bahasa(x + z) for z in S) for x in S})


def kurung(t):
    d = 0
    for c in t:
        d += 1 if c == "a" else -1
        if d < 0:
            return False
    return d == 0


L = {
    "genap huruf a": lambda t: t.count("a") % 2 == 0,
    "memuat 'abb'": lambda t: "abb" in t,
    "a^n b^n": lambda t: t == "a" * (len(t) // 2) + "b" * (len(t) // 2)
    and len(t) % 2 == 0,
    "kurung seimbang": kurung,
    "palindrom": lambda t: t == t[::-1],
}
print("1) Banyak kelas Myhill-Nerode dari awalan sampai panjang n")
print("                    n =", *(f"{n:4}" for n in range(1, 7)))
for nama, f in L.items():
    print(f"  {nama:<20}", *(f"{kelas(f, 'ab', n):4}"
                             for n in range(1, 7)))


def bisa_dipompa(bahasa, w, p):
    """Adakah w = xyz, |xy| <= p, y tak kosong, yang tetap
    di dalam bahasa untuk ulangan 0, 2, dan 3?"""
    for i in range(p):
        for j in range(i + 1, p + 1):
            x, y, z = w[:i], w[i:j], w[j:]
            if all(bahasa(x + y * k + z) for k in (0, 2, 3)):
                return x, y, z
    return None


print("\n2) Pumping lemma dengan p = 5")
for nama, w in (("genap huruf a", "aabbaabbaa"),
                ("a^n b^n", "aaaaabbbbb"),
                ("palindrom", "aaaaabaaaaa")):
    print(f"  {nama:<14} {w}: {bisa_dipompa(L[nama], w, 5)}")

print("\n3) Lolos pumping lemma belum tentu regular")


def licik(t):
    """c^k a^n b^n dengan k >= 1, atau tanpa c: bebas a* b*"""
    k = len(t) - len(t.lstrip("c"))
    s = t[k:]
    n = s.count("a")
    if "c" in s or s != "a" * n + "b" * (len(s) - n):
        return False
    return k == 0 or len(s) == 2 * n


w = [t for n in range(1, 9) for t in map("".join, product("abc", repeat=n))
     if licik(t)]
print(f"  {len(w)} kata, semuanya bisa dipompa dengan p = 1:",
      all(bisa_dipompa(licik, t, 1) for t in w))
A = ["c" + "a" * i for i in range(1, 9)]
Z = ["b" * i for i in range(1, 9)]
print("  tetapi awalan c a^i terbedakan:",
      len({tuple(licik(x + z) for z in Z) for x in A}), "dari 8")

print("\n4) Satu penghitung sudah cukup untuk kurung")
for t in ("aabb", "abab", "abba"):
    d, j = 0, []
    for c in t:
        d += 1 if c == "a" else -1
        j.append(d)
    print(f"  {t.replace('a', '(').replace('b', ')')}: {j}",
          "seimbang" if kurung(t) else "tidak")`
  },

  output: `1) Banyak kelas Myhill-Nerode dari awalan sampai panjang n
                    n =    1    2    3    4    5    6
  genap huruf a           2    2    2    2    2    2
  memuat 'abb'            1    3    4    4    4    4
  a^n b^n                 3    5    7    9   11   13
  kurung seimbang         3    4    5    6    7    8
  palindrom               3    7   15   31   63  127

2) Pumping lemma dengan p = 5
  genap huruf a  aabbaabbaa: ('', 'aa', 'bbaabbaa')
  a^n b^n        aaaaabbbbb: None
  palindrom      aaaaabaaaaa: None

3) Lolos pumping lemma belum tentu regular
  64 kata, semuanya bisa dipompa dengan p = 1: True
  tetapi awalan c a^i terbedakan: 8 dari 8

4) Satu penghitung sudah cukup untuk kurung
  (()): [1, 2, 1, 0] seimbang
  ()(): [1, 0, 1, 0] seimbang
  ())(: [1, 0, -1, 0] tidak`,

  proyek: [
    {
      nama: 'Seberapa dalam kurung di kode yang sungguhan? (kode di situs catatan ini)',
      isi: `Secara teori, memeriksa kurung seimbang mustahil dengan DFA. Aku ingin tahu seberapa dalam kurung yang benar-benar ditulis orang, jadi kuhitung di 294 contoh kode Python di situs ini, dengan teks dan komentar dibuang lebih dulu:

| Kedalaman terbesar | Banyak contoh |
|---|---|
| 1 | 4 |
| 2 | 54 |
| 3 | 107 |
| 4 | 86 |
| 5 | 34 |
| 6 atau lebih | 9 |

Semuanya seimbang, dan yang paling dalam hanya **10**. Kalau jenis kurungnya tidak dibedakan, DFA dengan 12 keadaan sebenarnya sudah cukup untuk seluruh kumpulan ini.

Lalu kenapa semua orang memakai tumpukan? Karena DFA itu akan salah pada contoh pertama yang kedalamannya 11, dan ia tidak bisa mengatakan **kurung mana** yang tidak ditutup. Untuk membedakan tiga jenis kurung pun keadaannya meledak, sebab setiap susunan kurung yang terbuka butuh keadaan sendiri. Tumpukan tidak punya batas itu, dan kodenya malah lebih pendek.

Teori memberi tahu apa yang tidak mungkin **untuk semua masukan**. Untuk masukan yang terbatas, yang menentukan tetap mana yang lebih mudah ditulis dan diperiksa.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai pumping lemma untuk membuktikan regular.',
      kenapa: 'Ada bahasa tidak regular yang lolos.',
      benar: 'Buat DFA-nya, atau hitung kelas Myhill-Nerode.'
    },
    {
      salah: 'Memilih sendiri pembagian xyz yang gagal.',
      kenapa: 'Harus gagal untuk semua pembagian, bukan satu.',
      benar: 'Pilih string yang memaksa y berada di satu jenis huruf.'
    },
    {
      salah: 'Menyebut "regex tidak bisa mencocokkan kurung" tanpa syarat.',
      kenapa: 'Untuk kedalaman terbatas bisa, dan sebagian mesin regex punya fitur tambahan.',
      benar: 'Sebut "untuk kedalaman sembarang, dengan regex murni".'
    },
    {
      salah: 'Menyimpulkan tidak regular dari angka program saja.',
      kenapa: 'Program hanya melihat sampai panjang tertentu.',
      benar: 'Pakai angkanya sebagai petunjuk, lalu tulis buktinya.'
    }
  ],

  analogi: `Bayangkan pelayan yang menghafal pesanan dengan **mengikat simpul di satu tali pendek**.

Untuk pertanyaan "apakah jumlah tamunya genap?", satu simpul cukup: ikat, lepas, ikat, lepas. Untuk "apakah setiap tamu yang datang sudah pulang?", ia butuh satu simpul per tamu, dan talinya habis. Yang kurang bukan kepintarannya, melainkan **talinya**. Automata pushdown di topik berikutnya hanyalah pelayan yang diberi tumpukan piring tanpa batas.`,

  latihan: [
    'Buktikan bahasa "banyak a lebih banyak dari b" tidak regular dengan himpunan pembeda.',
    'Hitung kelas untuk "panjangnya kelipatan 4" dan gambar DFA-nya.',
    'Apakah bahasa "string biner yang nilainya kelipatan 7" regular? Berapa kelasnya?',
    'Kenapa bahasa ww (string yang diulang dua kali) tidak regular?'
  ]
});

TOPICS.push({
  id: 'oto-tata-bahasa',
  judul: 'Tata Bahasa Bebas Konteks & Automata Pushdown',
  kategori: 'oto',
  tag: ['CFG', 'tata bahasa bebas konteks', 'pohon urai', 'ambiguitas', 'pushdown automata', 'BNF', 'CYK'],
  ringkas: 'Aturan yang bisa memuat dirinya sendiri, cukup kuat untuk kode program; dan apa akibatnya kalau satu kalimat punya dua pohon.',

  fungsi: `**Mendefinisikan struktur bersarang, seperti ekspresi, kurung, dan bahasa pemrograman, tanpa keraguan.**

Terpakai di:

- **Spesifikasi bahasa pemrograman** — ditulis dalam BNF
- **JSON, XML, SQL** — semuanya punya tata bahasa
- **Pembangkit pengurai** — ANTLR, yacc, tree-sitter
- **Pengolahan bahasa alami** — struktur kalimat`,

  feynman: {
    inti: `"Kakak membawa kucing dengan keranjang." Keranjangnya dipakai membawa, atau milik kucing? Kalimatnya satu, artinya dua, karena **susunannya** bisa dibaca dengan dua cara.

Manusia menebak dari konteks. Komputer tidak boleh menebak: kalau "8 - 3 - 2" bisa berarti 3 atau 7, programnya tidak bisa dipercaya.

Tata bahasa adalah aturan menyusun kalimat dari potongan-potongan, dan sebuah potongan boleh berisi potongan sejenis yang lebih kecil. Itulah yang membuat kurung di dalam kurung mungkin. Tugas perancang bahasa: menulis aturannya sehingga setiap kalimat hanya punya **satu** susunan.`,
    istilah: [
      { awam: 'aturan "ini boleh diganti dengan itu"', teknis: 'aturan produksi' },
      { awam: 'simbol yang masih harus diganti', teknis: 'nonterminal (variabel)' },
      { awam: 'simbol yang muncul di hasil akhir', teknis: 'terminal' },
      { awam: 'gambar cara kalimat disusun', teknis: 'pohon urai (parse tree)' },
      { awam: 'satu kalimat, lebih dari satu pohon', teknis: 'ambigu' }
    ],
    uji: [
      'Bagaimana cara menulis aturan supaya perkalian didahulukan tanpa kurung?',
      'Kenapa S -> aSb bisa menghasilkan a^n b^n, padahal DFA tidak bisa mengenalinya?',
      'Apakah semua ambiguitas berbahaya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis tata bahasa untuk ekspresi, memeriksa ambiguitasnya, dan memperbaikinya dengan tingkatan.',
    alat: ['Notasi BNF', 'Program penghitung pohon', 'Kertas untuk pohon'],
    langkah: [
      { judul: 'Tulis contoh kalimatnya dulu',
        isi: `Termasuk yang harus ditolak.` },
      { judul: 'Cari bagian yang berulang ke dalam',
        isi: `Di situlah aturan yang memuat dirinya sendiri.` },
      { judul: 'Buat satu nonterminal per tingkat prioritas',
        isi: `Jumlah berisi kali, kali berisi pangkat, pangkat berisi atom.` },
      { judul: 'Tentukan arah pengelompokan',
        isi: `E -> E - T mengelompokkan ke kiri. E -> T - E mengelompokkan ke kanan.` },
      { judul: 'Hitung pohonnya',
        isi: `Untuk beberapa kalimat uji, pastikan pohonnya tepat satu.` }
    ],
    cek: [
      'Setiap nonterminal punya jalan menuju terminal',
      'Kalimat uji punya tepat satu pohon',
      'Prioritas dan arah pengelompokan sesuai harapan',
      'Kalimat yang salah memang ditolak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu kalimat, 429 pohon',

  konsep: `
**Tata bahasa bebas konteks**

Setiap aturan berbentuk A -> sesuatu. "Bebas konteks" berarti A boleh diganti di mana pun ia muncul, tanpa melihat tetangganya.

**Ambiguitas ekspresi**

Aturan E -> E - E membolehkan pengelompokan apa pun. Banyak pohonnya mengikuti bilangan Catalan: 1, 2, 5, 14, 42, 132, 429. Dengan aturan bertingkat, pohonnya satu:

- jumlah -> jumlah - kali, atau kali
- kali -> kali * faktor, atau faktor
- faktor -> angka, atau ( jumlah )

**Tidak semua bisa disembuhkan**

Ada bahasa yang semua tata bahasanya ambigu. Dan tidak ada program yang bisa memutuskan, untuk sembarang tata bahasa, apakah ia ambigu. Yang bisa: menghitung pohon untuk satu kalimat tertentu.

**Automata pushdown**

NFA ditambah satu **tumpukan**. Kemampuannya persis sama dengan tata bahasa bebas konteks. Tumpukan itulah yang mengingat kurung mana yang belum ditutup.

Berbeda dengan automata hingga, di sini versi deterministiknya **lebih lemah**. Untungnya hampir semua bahasa pemrograman cukup dengan versi deterministik, dan karena itu bisa diurai dalam waktu linear.

**CYK**

Algoritma dynamic programming yang mengurai tata bahasa bebas konteks mana pun dalam waktu n³, asalkan aturannya berbentuk A -> BC atau A -> a (bentuk normal Chomsky).

**Batasnya**

a^n b^n c^n tidak bisa. Aturan seperti "peubah harus dideklarasikan sebelum dipakai" juga tidak, dan karena itu kompilator memeriksanya di tahap terpisah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# CYK yang menghitung pohon: jumlahkan semua titik potong
T[i, i + p, A] = sum(
    T[i, m, r[0]] * T[m, i + p, r[1]]
    for r in R if isinstance(r, tuple)
    for m in range(i + 1, i + p))`,
      penjelasan: `
**Bagian 1**: satu aturan menghasilkan ab, aabb, aaabbb: pasangan yang tidak bisa dikenali DFA.

**Bagian 2**: delapan bilangan yang dikurangkan punya **429** pohon dengan aturan ambigu, dan selalu satu dengan aturan bertingkat.

**Bagian 3**: akibatnya nyata. 8 - 3 - 2 bisa bernilai 3 atau 7, dan 2 - 3 * 4 bisa bernilai -10 atau -4.

**Bagian 4**: "if c if c s else s" punya dua pohon: else-nya milik if yang mana? Kebanyakan bahasa menetapkan if terdekat. Python menghindarinya dengan indentasi.

**Bagian 5**: tumpukan memeriksa tiga jenis kurung sekaligus. "([)]" ditolak karena urutan menutupnya silang, walaupun jumlah setiap jenisnya cocok.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tata bahasa bebas konteks: penurunan,
# keambiguan, CYK, dan automata pushdown.
# ============================================
from functools import lru_cache


def turunan(G, S, maks):
    """Semua kata sampai panjang maks, urut lebar."""
    hasil, antre, lihat = [], [S], {S}
    for f in antre:
        i = next((i for i, c in enumerate(f) if c.isupper()), None)
        if i is None:
            hasil.append(f)
            continue
        for k in G[f[i]]:
            g = f[:i] + k + f[i + 1:]
            if sum(not c.isupper() for c in g) <= maks and \
                    len(g) <= maks + 2 and g not in lihat:
                lihat.add(g)
                antre.append(g)
    return hasil


print("1) S -> aSb | (kosong)")
print("  ", turunan({"S": ["aSb", ""]}, "S", 6))


def banyak_pohon(aturan, S, kata):
    """CYK yang menghitung pohon. Aturan: A -> BC atau A -> a"""
    n = len(kata)
    T = {}
    for i, k in enumerate(kata):
        for A, R in aturan.items():
            T[i, i + 1, A] = sum(r == k for r in R)
    for p in range(2, n + 1):
        for i in range(n - p + 1):
            for A, R in aturan.items():
                T[i, i + p, A] = sum(
                    T[i, m, r[0]] * T[m, i + p, r[1]]
                    for r in R if isinstance(r, tuple)
                    for m in range(i + 1, i + p))
    return T[0, n, S]


# E -> E o E | n  (ambigu), dalam bentuk Chomsky
ambigu = {"E": [("E", "X"), "n"], "X": [("O", "E")], "O": ["-", "*"]}
# E -> E - T | T ; T -> T * F | F  (bertingkat)
tingkat = {"E": [("E", "X"), ("T", "Y"), "n"], "X": [("M", "T")],
           "T": [("T", "Y"), "n"], "Y": [("K", "F")], "F": ["n"],
           "M": ["-"], "K": ["*"]}
print("\n2) Banyak pohon untuk satu kalimat")
for n in (2, 3, 4, 6, 8):
    k = ["n"] + ["-", "n"] * (n - 1)
    print(f"  {n} bilangan dikurangkan: ambigu"
          f" {banyak_pohon(ambigu, 'E', k):4}, bertingkat"
          f" {banyak_pohon(tingkat, 'E', k)}")


@lru_cache(None)
def nilai(t):
    """Semua hasil yang mungkin dari tata bahasa ambigu."""
    if len(t) == 1:
        return frozenset([t[0]])
    h = set()
    for i in range(1, len(t), 2):
        for a in nilai(t[:i]):
            for b in nilai(t[i + 1:]):
                h.add(a - b if t[i] == "-" else a * b)
    return frozenset(h)


print("\n3) Akibatnya pada arti")
for t in ((8, "-", 3, "-", 2), (2, "-", 3, "*", 4)):
    print(" ", *t, "-> bisa bernilai", sorted(nilai(t)))

print("\n4) Else menggantung: 'if c if c s else s'")
gantung = {"S": [("I", "S"), ("J", "Q"), "s"], "I": [("F", "C")],
           "J": [("I", "S")], "Q": [("L", "S")],
           "F": ["if"], "C": ["c"], "L": ["else"]}
print("  pohon:", banyak_pohon(gantung, "S",
                               "if c if c s else s".split()))


def pda(t, pasang={")": "(", "]": "[", "}": "{"}):
    tumpuk, puncak = [], 0
    for c in t:
        if c in pasang.values():
            tumpuk.append(c)
        elif not tumpuk or tumpuk.pop() != pasang[c]:
            return False, puncak
        puncak = max(puncak, len(tumpuk))
    return not tumpuk, puncak


print("\n5) Automata pushdown: tiga jenis kurung")
for t in ("{[()]}", "([)]", "((("):
    print(f"  {t:<7}: {pda(t)}")`
  },

  output: `1) S -> aSb | (kosong)
   ['', 'ab', 'aabb', 'aaabbb']

2) Banyak pohon untuk satu kalimat
  2 bilangan dikurangkan: ambigu    1, bertingkat 1
  3 bilangan dikurangkan: ambigu    2, bertingkat 1
  4 bilangan dikurangkan: ambigu    5, bertingkat 1
  6 bilangan dikurangkan: ambigu   42, bertingkat 1
  8 bilangan dikurangkan: ambigu  429, bertingkat 1

3) Akibatnya pada arti
  8 - 3 - 2 -> bisa bernilai [3, 7]
  2 - 3 * 4 -> bisa bernilai [-10, -4]

4) Else menggantung: 'if c if c s else s'
  pohon: 2

5) Automata pushdown: tiga jenis kurung
  {[()]} : (True, 3)
  ([)]   : (False, 2)
  (((    : (False, 3)`,

  proyek: [
    {
      nama: 'Garis pemisah menu dan aturan fuzzy (praktikum Kecerdasan Buatan)',
      isi: `Di 31 berkas Python praktikumku ada 110 ekspresi aritmetika dan logika. Sebanyak **18** di antaranya memuat dua operator atau lebih tanpa kurung, jadi akan ambigu kalau bahasanya tidak punya aturan prioritas. Dua contohnya bernasib berbeda.

**Yang berbahaya**: \`"\\n" + "=" * 45\`, untuk mencetak garis di bawah satu baris kosong.

| Dibaca sebagai | Hasil |
|---|---|
| \`"\\n" + ("=" * 45)\` | 1 baris kosong, lalu 45 tanda sama dengan |
| \`("\\n" + "=") * 45\` | 45 baris, masing-masing satu tanda |

Python memilih yang pertama karena perkalian lebih tinggi, bahkan untuk teks.

**Yang aman**: syarat aturan fuzzy, \`terjual & permintaan & harga & profit\`. Ada 5 pohon, tetapi operasinya mengambil nilai terkecil, dan nilai terkecil dari empat angka tidak bergantung pada pengelompokannya. Ambiguitasnya ada, akibatnya tidak.

Jadi pertanyaan yang tepat bukan hanya "apakah ambigu?", melainkan "apakah pohonnya memberi **arti berbeda**?" Meski begitu, aku tetap akan memberi kurung kalau operatornya campuran, karena pembaca kodenya juga harus mengurai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis E -> E + E untuk bahasa sungguhan.',
      kenapa: 'Setiap ekspresi panjang punya banyak pohon.',
      benar: 'Buat satu tingkat per prioritas.'
    },
    {
      salah: 'Mengatur prioritas benar tetapi arahnya terbalik.',
      kenapa: '8 - 3 - 2 menjadi 7.',
      benar: 'Pengurangan dan pembagian ke kiri; pangkat ke kanan.'
    },
    {
      salah: 'Memaksakan semua aturan ke dalam tata bahasa.',
      kenapa: '"Peubah harus sudah ada" tidak bebas konteks.',
      benar: 'Periksa setelah pohonnya jadi.'
    },
    {
      salah: 'Mengira ambiguitas sama dengan salah.',
      kenapa: 'Kalimatnya sah, hanya artinya lebih dari satu.',
      benar: 'Periksa apakah pohon-pohonnya memberi hasil berbeda.'
    }
  ],

  analogi: `Bayangkan **boneka Rusia** yang disimpan bersarang.

Aturannya: sebuah boneka berisi boneka lain, atau kosong. Dengan satu kalimat itu, kamu sudah menggambarkan susunan sedalam apa pun. Untuk membongkarnya, kamu meletakkan setiap tutup di atas **tumpukan**. Saat memasangnya kembali, tutup paling atas selalu yang dibutuhkan lebih dulu. DFA tidak punya meja untuk tumpukan tutup itu.`,

  latihan: [
    'Tulis tata bahasa untuk daftar bersarang seperti [1,[2,3],[]].',
    'Tambahkan operator pangkat yang mengelompok ke kanan pada tata bahasa bertingkat.',
    'Tulis tata bahasa yang menyelesaikan masalah else menggantung.',
    'Hitung pohon untuk "a and b or c" dengan aturan ambigu. Apakah nilainya bisa berbeda?'
  ]
});

TOPICS.push({
  id: 'oto-pengurai',
  judul: 'Pemindai, Pengurai & Kompilator Mini',
  kategori: 'oto',
  tag: ['parser', 'lexer', 'pengurai turun rekursif', 'pohon sintaks', 'kompilator', 'AST', 'token'],
  ringkas: 'Perjalanan dari teks menjadi hasil: memotong token, membangun pohon, menyusun perintah, lalu menjalankannya; dalam satu program kecil.',

  fungsi: `**Membaca bahasa buatan sendiri dengan benar, dan menunjukkan letak kesalahannya.**

Terpakai di:

- **Kompilator dan interpreter** — semuanya dimulai begini
- **Rumus di lembar kerja** — =A1+B2*3
- **Berkas konfigurasi dan templat** — Blade, YAML, JSON
- **Editor kode** — pewarnaan, format otomatis, pencarian definisi`,

  feynman: {
    inti: `Saat membaca kalimat, matamu bekerja dua tahap. Pertama, huruf-huruf dikelompokkan menjadi **kata**. Kedua, kata-kata disusun menjadi **arti**: siapa melakukan apa.

Komputer melakukan hal yang sama. Pemindai mengubah "3.5*(r+1)" menjadi keping: 3.5, kali, kurung buka, r, tambah, 1, kurung tutup. Pengurai menyusunnya menjadi pohon, dengan operasi terakhir di puncak.

Setelah pohonnya jadi, sisanya mudah. Menghitung, menerjemahkan, atau merapikan kode hanyalah cara berbeda untuk **menjelajahi pohon** yang sama.`,
    istilah: [
      { awam: 'potongan terkecil yang bermakna', teknis: 'token' },
      { awam: 'yang memotong teks menjadi token', teknis: 'pemindai (lexer)' },
      { awam: 'yang menyusun token menjadi pohon', teknis: 'pengurai (parser)' },
      { awam: 'pohon tanpa kurung dan tanda baca', teknis: 'pohon sintaks abstrak (AST)' },
      { awam: 'satu fungsi untuk setiap aturan', teknis: 'turun rekursif (recursive descent)' }
    ],
    uji: [
      'Kenapa pemindaian dipisah dari penguraian?',
      'Bagaimana kode yang sama membuat pengurangan mengelompok ke kiri dan pangkat ke kanan?',
      'Kenapa pesan galat harus menyebut apa yang diharapkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis pengurai untuk bahasa kecil, lengkap dengan pesan galat yang menunjuk kolomnya.',
    alat: ['Python', 'Modul re untuk pemindai', 'Modul ast untuk melihat pohon kode Python'],
    langkah: [
      { judul: 'Daftar jenis tokennya',
        isi: `Angka, nama, operator, spasi. Simpan juga posisinya untuk pesan galat.` },
      { judul: 'Tulis tata bahasa bertingkat',
        isi: `Satu baris per prioritas, dari yang paling longgar.` },
      { judul: 'Ubah setiap baris menjadi satu fungsi',
        isi: `Pengulangan menjadi while, pilihan menjadi if.` },
      { judul: 'Hasilkan pohon, jangan langsung menghitung',
        isi: `Pohonnya bisa dipakai lagi untuk hal lain.` },
      { judul: 'Tulis pesan galatnya',
        isi: `Kolom berapa, apa yang diharapkan, dan apa yang ditemukan.` }
    ],
    cek: [
      'Semua token tahu posisinya',
      '8-3-2, 2^3^2, dan -2^2 diuji',
      'Sisa token setelah selesai dianggap galat',
      'Pesan galat menyebut kolom'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu fungsi untuk satu aturan',

  konsep: `
**Tahapannya**

- **Pemindai** — teks menjadi token; cukup dengan bahasa regular
- **Pengurai** — token menjadi pohon; butuh bebas konteks
- **Pemeriksa makna** — peubah sudah ada? tipenya cocok?
- **Pembangkit kode** — pohon menjadi perintah
- **Mesin** — menjalankan perintahnya

**Turun rekursif**

Setiap aturan tata bahasa menjadi fungsi. Aturan yang memanggil dirinya di **paling kiri** (E -> E - T) tidak bisa ditulis langsung, karena fungsinya akan memanggil dirinya tanpa henti. Ubah menjadi pengulangan: T (- T)*.

Bentuk itu juga menentukan arahnya:

- **while** membungkus hasil lama di sebelah kiri: mengelompok ke kiri
- **memanggil diri** di sebelah kanan: mengelompok ke kanan

**Keluarga pengurai lain**

- **LL** — dari atas ke bawah; turun rekursif termasuk di sini
- **LR** — dari bawah ke atas; menerima lebih banyak tata bahasa, biasanya dibangkitkan alat
- **Pratt** — turun rekursif dengan tabel prioritas

**Mesin tumpukan**

Menjelajahi pohon anak lebih dulu, baru operatornya, menghasilkan urutan yang bisa dijalankan dengan satu tumpukan. Bytecode Python dan Java bekerja dengan prinsip ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def jumlah(self):
    p = self.kali()
    while o := self.ambil("+", "-"):    # ke kiri
        p = (o, p, self.kali())
    return p

def pangkat(self):
    p = self.atom()                     # ke kanan
    return ("^", p, self.tanda()) if self.ambil("^") else p`,
      penjelasan: `
**Bagian 1**: spasi dibuang, dan token terakhir yang kosong menandai akhir baris.

**Bagian 2**: 8-3-2 menjadi (8-3)-2, sedangkan 2^3^2 menjadi 2^(3^2). Untuk -2^2, tandanya di **luar** pangkat.

**Bagian 3**: "x = 2+3*4" menjadi enam perintah. Kurungnya tidak diperlukan lagi; urutannya sudah menyimpan prioritasnya.

**Bagian 4**: hasilnya 3, 512, dan -4, sama dengan aturan Python (yang menulis pangkat dengan dua bintang).

**Bagian 5**: setiap galat menyebut kolom, harapan, dan temuannya. "2 3" ditolak karena setelah ekspresi selesai masih ada sisa.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dari teks ke hasil: pemindai, pengurai turun
# rekursif, pohon sintaks, dan mesin tumpukan.
# ============================================
import re

JENIS = [("ANGKA", r"\d+(?:\.\d+)?"), ("NAMA", r"[A-Za-z_]\w*"),
         ("OP", r"[-+*/^()=]"), ("SPASI", r"\s+"), ("ASING", r".")]
POLA = re.compile("|".join(f"(?P<{n}>{p})" for n, p in JENIS))


def pindai(teks):
    h = []
    for m in POLA.finditer(teks):
        if m.lastgroup == "ASING":
            raise SyntaxError(f"kolom {m.start() + 1}: karakter"
                              f" '{m[0]}' tidak dikenal")
        if m.lastgroup != "SPASI":
            h.append((m.lastgroup, m[0], m.start() + 1))
    return h + [("AKHIR", "", len(teks) + 1)]


class Pengurai:
    """perintah -> NAMA '=' jumlah | jumlah
    jumlah   -> kali (('+'|'-') kali)*
    kali     -> tanda (('*'|'/') tanda)*
    tanda    -> '-' tanda | pangkat
    pangkat  -> atom ('^' tanda)?
    atom     -> ANGKA | NAMA | '(' jumlah ')'"""

    def __init__(self, teks):
        self.t, self.i = pindai(teks), 0

    def lihat(self):
        return self.t[self.i][1]

    def ambil(self, *isi):
        if self.lihat() in isi and self.t[self.i][0] == "OP":
            self.i += 1
            return self.t[self.i - 1][1]

    def gagal(self, harap):
        j, v, k = self.t[self.i]
        raise SyntaxError(f"kolom {k}: butuh {harap}, dapat"
                          f" '{v or 'akhir baris'}'")

    def perintah(self):
        if self.t[0][0] == "NAMA" and self.t[1][1] == "=":
            self.i = 2
            p = ("=", self.t[0][1], self.jumlah())
        else:
            p = self.jumlah()
        if self.t[self.i][0] != "AKHIR":
            self.gagal("operator")
        return p

    def jumlah(self):
        p = self.kali()
        while o := self.ambil("+", "-"):
            p = (o, p, self.kali())
        return p

    def kali(self):
        p = self.tanda()
        while o := self.ambil("*", "/"):
            p = (o, p, self.tanda())
        return p

    def tanda(self):
        if self.ambil("-"):
            return ("neg", self.tanda())
        return self.pangkat()

    def pangkat(self):
        p = self.atom()
        return ("^", p, self.tanda()) if self.ambil("^") else p

    def atom(self):
        j, v, _ = self.t[self.i]
        if j == "ANGKA":
            self.i += 1
            return float(v) if "." in v else int(v)
        if j == "NAMA":
            self.i += 1
            return v
        if self.ambil("("):
            p = self.jumlah()
            return p if self.ambil(")") else self.gagal("')'")
        self.gagal("angka, nama, atau '('")


def susun(p):
    """Pohon -> perintah mesin tumpukan."""
    if isinstance(p, tuple) and p[0] == "=":
        return susun(p[2]) + [f"SIMPAN {p[1]}"]
    if isinstance(p, tuple):
        return [k for a in p[1:] for k in susun(a)] + [p[0]]
    return [f"DORONG {p}"]


def jalankan(kode, M):
    s = []
    for k in kode:
        if k.startswith("DORONG"):
            v = k[7:]
            s.append(M[v] if v in M else float(v))
        elif k.startswith("SIMPAN"):
            M[k[7:]] = s[-1]
        elif k == "neg":
            s.append(-s.pop())
        else:
            b, a = s.pop(), s.pop()
            s.append({"+": lambda: a + b, "-": lambda: a - b,
                      "*": lambda: a * b, "/": lambda: a / b,
                      "^": lambda: a ** b}[k]())
    return s[-1]


print("1) Token:", [t[1] for t in pindai("luas = 3.5*(r+1)")])
print("2) Pohon 8-3-2 :", Pengurai("8-3-2").perintah())
print("   Pohon 2^3^2 :", Pengurai("2^3^2").perintah())
print("   Pohon -2^2  :", Pengurai("-2^2").perintah())
k = susun(Pengurai("x = 2+3*4").perintah())
print("3) Kode mesin  :", k)

print("4) Hasil")
M = {}
for t in ("8-3-2", "2^3^2", "-2^2", "x = 2+3*4", "(x-4)/5"):
    print(f"   {t:<10} = {jalankan(susun(Pengurai(t).perintah()), M):g}")

print("5) Pesan galat")
for t in ("3 + * 4", "(1 + 2", "7 @ 2", "2 3"):
    try:
        Pengurai(t).perintah()
    except SyntaxError as e:
        print(f"   {t:<8}-> {e}")`
  },

  output: `1) Token: ['luas', '=', '3.5', '*', '(', 'r', '+', '1', ')', '']
2) Pohon 8-3-2 : ('-', ('-', 8, 3), 2)
   Pohon 2^3^2 : ('^', 2, ('^', 3, 2))
   Pohon -2^2  : ('neg', ('^', 2, 2))
3) Kode mesin  : ['DORONG 2', 'DORONG 3', 'DORONG 4', '*', '+', 'SIMPAN x']
4) Hasil
   8-3-2      = 3
   2^3^2      = 512
   -2^2       = -4
   x = 2+3*4  = 14
   (x-4)/5    = 2
5) Pesan galat
   3 + * 4 -> kolom 5: butuh angka, nama, atau '(', dapat '*'
   (1 + 2  -> kolom 7: butuh ')', dapat 'akhir baris'
   7 @ 2   -> kolom 3: karakter '@' tidak dikenal
   2 3     -> kolom 3: butuh operator, dapat '3'`,

  proyek: [
    {
      nama: 'Kode praktikum dilihat dari mata kompilator (praktikum Kecerdasan Buatan)',
      isi: `Algoritma genetika praktikumku terdiri atas 6 berkas Python. Python punya modul \`tokenize\` dan \`ast\`, jadi untuk catatan ini kulihat kode itu seperti pengurai melihatnya:

| Bentuk | Jumlah |
|---|---|
| huruf | 8.028 |
| baris | 225 |
| token | 1.758 |
| simpul pohon | 1.602 |

Dari baris \`posisi2 = random.randint(posisi1 + 1, len(kromosom) - 1)\`, pemindai mengeluarkan 17 token. Setelah menjadi pohon, semua kurung, koma, dan titiknya **hilang**. Yang tersisa: sebuah penugasan, yang berisi pemanggilan, yang berisi sebuah penjumlahan dan sebuah pengurangan.

Yang menarik, ada 35 token INDENT dan 35 DEDENT. Pemindai Python **menghitung** spasi di awal baris dengan sebuah tumpukan dan mengubahnya menjadi semacam kurung buka dan kurung tutup. Jadi indentasi bagi pengurai tidak berbeda dari kurung kurawal di bahasa lain.

Pesan galat yang sering kubaca juga jadi masuk akal. Untuk \`x = (1 + 2\`, Python menjawab \`'(' was never closed\` dan menunjuk kolom **5**, tempat kurungnya dibuka, bukan akhir baris. Ia bisa melakukannya karena posisi kurung itu ikut disimpan, sama seperti posisi token di program di atas.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Langsung menghitung sambil mengurai.',
      kenapa: 'Sulit ditambah fitur, dan kode yang salah bisa sempat berjalan.',
      benar: 'Bangun pohonnya dulu.'
    },
    {
      salah: 'Menulis fungsi untuk aturan rekursif kiri apa adanya.',
      kenapa: 'Fungsinya memanggil dirinya tanpa membaca apa pun.',
      benar: 'Ubah menjadi pengulangan.'
    },
    {
      salah: 'Tidak memeriksa sisa token.',
      kenapa: '"2 3" dianggap sah dengan hasil 2.',
      benar: 'Pastikan token berikutnya adalah akhir.'
    },
    {
      salah: 'Memakai eval untuk rumus dari pengguna.',
      kenapa: 'Teksnya bisa berisi kode apa saja.',
      benar: 'Tulis pengurai kecil yang hanya mengenal aritmetika.'
    }
  ],

  analogi: `Bayangkan **dapur restoran** yang menerima pesanan lisan.

Pelayan memecah ucapan pelanggan menjadi butir pesanan: itu pemindai. Kepala dapur menyusunnya: saus harus jadi sebelum steik, steik sebelum disajikan. Itu pohonnya. Lalu ia menulis **urutan kerja** di papan, satu baris satu tindakan. Juru masak tidak perlu mendengar ucapan aslinya; ia cukup mengikuti papan dari atas ke bawah.`,

  latihan: [
    'Tambahkan operator sisa bagi dengan prioritas yang sama seperti perkalian.',
    'Tambahkan pemanggilan fungsi seperti akar(9). Aturan mana yang berubah?',
    'Jalankan modul ast pada satu fungsi buatanmu dan gambar pohonnya.',
    'Tulis penjelajah pohon yang mencetak ekspresi dengan kurung sesedikit mungkin.'
  ]
});

TOPICS.push({
  id: 'oto-turing',
  judul: 'Mesin Turing & Batas Komputasi',
  kategori: 'oto',
  tag: ['mesin turing', 'halting problem', 'masalah henti', 'undecidable', 'busy beaver', 'collatz', 'komputabilitas'],
  ringkas: 'Model paling sederhana yang sekuat semua komputer, dan masalah yang tidak bisa diselesaikan program mana pun, seberapa pun cepat mesinnya.',

  fungsi: `**Mengetahui batas mutlak komputasi, supaya bisa mengenali permintaan yang mustahil dan mencari penggantinya.**

Terpakai di:

- **Alat pemeriksa kode** — kenapa selalu ada peringatan palsu atau yang terlewat
- **Batas waktu (timeout)** — pengganti jawaban pasti
- **Antivirus** — tidak ada pendeteksi yang sempurna
- **Menilai sebuah bahasa** — apakah Turing-lengkap?`,

  feynman: {
    inti: `Bayangkan juru tulis dengan gulungan kertas berpetak tanpa ujung, sebatang pensil, dan daftar aturan pendek. Ia hanya melihat **satu petak**: baca, tulis, geser satu langkah, ikuti aturan berikutnya. Mengejutkan, tetapi ia bisa menghitung apa pun yang bisa dihitung komputermu. Hanya jauh lebih lama.

Sekarang pertanyaan yang kelihatannya mudah: bisakah kita membuat program yang memeriksa apakah program lain akan **berhenti** atau berputar selamanya?

Tidak. Bukan karena belum ditemukan, melainkan karena mustahil. Seandainya ada, aku bisa menulis program yang bertanya "apakah aku akan berhenti?" lalu melakukan kebalikannya.`,
    istilah: [
      { awam: 'gulungan petak tanpa ujung', teknis: 'pita' },
      { awam: 'selalu berhenti dan menjawab benar', teknis: 'memutuskan (decidable)' },
      { awam: 'program A dipakai untuk menjawab soal B', teknis: 'reduksi' },
      { awam: 'apakah program ini akan berhenti?', teknis: 'masalah henti (halting problem)' },
      { awam: 'sekuat mesin Turing', teknis: 'Turing-lengkap' }
    ],
    uji: [
      'Kalau komputer nyata memorinya terbatas, kenapa mesin Turing tetap model yang berguna?',
      'Bagaimana satu program membuktikan bahwa semua penguji henti pasti salah?',
      'Kenapa "sudah berjalan satu jam" tidak membuktikan apa pun?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis mesin Turing kecil, menjelaskan bukti masalah henti, dan mengenali masalah yang tidak bisa diputuskan.',
    alat: ['Simulator di Python', 'Batas langkah', 'Kertas untuk bukti'],
    langkah: [
      { judul: 'Tulis cara manusianya dengan satu petak pandang',
        isi: `Untuk a^n b^n c^n: coret satu a, satu b, satu c, lalu ulangi.` },
      { judul: 'Ubah menjadi keadaan',
        isi: `Satu keadaan untuk setiap "aku sedang mencari ...".` },
      { judul: 'Jalankan dengan batas langkah',
        isi: `Simulator tanpa batas bisa ikut berputar selamanya.` },
      { judul: 'Untuk masalah baru, tanyakan pertanyaan henti',
        isi: `Kalau alatmu bisa menjawab ini, apakah ia juga bisa menjawab masalah henti? Kalau ya, alat itu mustahil.` },
      { judul: 'Cari pengganti yang jujur',
        isi: `Batas waktu, jawaban "tidak tahu", atau bahasa yang lebih terbatas.` }
    ],
    cek: [
      'Setiap keadaan punya arti',
      'Simulasi punya batas langkah',
      '"Belum berhenti" tidak ditulis "tidak berhenti"',
      'Arah reduksinya benar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — program yang menentang pengujinya',

  konsep: `
**Mesin Turing**

Aturan berbentuk (keadaan, simbol) -> (tulis, geser, keadaan baru). Berbeda dengan DFA, ia boleh **menulis** dan **kembali**.

**Tesis Church-Turing**

Semua yang bisa dihitung dengan prosedur yang jelas bisa dihitung mesin Turing. Ini bukan teorema, karena "prosedur yang jelas" tidak punya definisi formal; tetapi semua model lain yang pernah diusulkan ternyata tidak lebih kuat.

**Bukti masalah henti**

Andaikan ada penguji(P) yang selalu benar. Tulis program nakal:

- kalau penguji(nakal) menjawab "berhenti", berputarlah selamanya
- kalau tidak, berhenti

Apa pun jawaban pengujinya, ia salah. Jadi penguji itu tidak ada.

**Teorema Rice**

Lebih luas lagi: setiap sifat yang tidak sepele tentang **perilaku** program tidak bisa diputuskan. Apakah dua fungsi selalu memberi hasil sama? Apakah baris ini pernah dijalankan? Tidak ada pemeriksa yang selalu benar dan selalu menjawab.

**Hierarki Chomsky**

| Kelas bahasa | Mesin | Contoh |
|---|---|---|
| regular | DFA | genap huruf a |
| bebas konteks | pushdown | a^n b^n |
| peka konteks | Turing dengan pita terbatas | a^n b^n c^n |
| terenumerasi rekursif | Turing | program yang berhenti |

**Mustahil secara umum, bukan setiap kali**

Untuk banyak program tertentu, kita bisa membuktikan ia berhenti. Yang tidak ada adalah **satu** cara untuk semuanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def lawan(penguji):
    """Bertanya tentang dirinya, lalu berbuat sebaliknya."""
    def nakal():
        if penguji(nakal):
            return "berputar selamanya"      # (disimulasikan)
        return "berhenti"
    return nakal`,
      penjelasan: `
**Bagian 1**: mesin menerima aabbcc dan menolak yang lain. Langkahnya tumbuh kira-kira empat kali lipat setiap n digandakan, karena ia bolak-balik di pita untuk setiap huruf.

**Bagian 2**: mesin dengan 4 keadaan bisa berjalan 107 langkah lalu **berhenti**. Ketiga mesin ini dikenal sebagai yang terlama untuk ukurannya. Untuk 5 keadaan rekornya 47.176.870 langkah, dan baru terbukti pada 2024. Program di atas hanya menjalankan mesinnya, tidak membuktikan rekornya.

**Bagian 3**: dugaan Collatz. Angka 27 butuh 111 langkah, padahal tetangganya hanya 10 dan 18. Belum ada yang bisa membuktikan bahwa semua bilangan pasti sampai ke 1.

**Bagian 4**: dua penguji sederhana, dan keduanya ditipu. Program di sini hanya mengembalikan tulisan "berputar selamanya", tidak sungguh berputar. Dua contoh tentu bukan bukti; buktinya ada di bagian konsep, dan berlaku untuk **semua** penguji.

**Bagian 5**: yang bisa dilakukan adalah memberi batas, lalu melaporkan "belum berhenti".
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mesin Turing, berang-berang sibuk, dan soal
# yang tidak bisa diputuskan program mana pun.
# ============================================


def turing(P, pita, maks=10 ** 6, awal="A"):
    """P: (keadaan, simbol) -> (tulis, arah, keadaan baru)"""
    T, i, q, n = dict(enumerate(pita)), 0, awal, 0
    while q not in ("Y", "N", "H") and n < maks:
        t, arah, q = P.get((q, T.get(i, "_")), ("_", 1, "N"))
        T[i] = t
        i += arah
        n += 1
    return q, n, T


ANBNCN = {   # coret satu a, satu b, satu c setiap putaran
    ("A", "a"): ("x", 1, "B"), ("A", "y"): ("y", 1, "E"),
    ("A", "_"): ("_", 1, "Y"),
    ("B", "a"): ("a", 1, "B"), ("B", "y"): ("y", 1, "B"),
    ("B", "b"): ("y", 1, "C"),
    ("C", "b"): ("b", 1, "C"), ("C", "z"): ("z", 1, "C"),
    ("C", "c"): ("z", -1, "D"),
    ("D", "a"): ("a", -1, "D"), ("D", "b"): ("b", -1, "D"),
    ("D", "y"): ("y", -1, "D"), ("D", "z"): ("z", -1, "D"),
    ("D", "x"): ("x", 1, "A"),
    ("E", "y"): ("y", 1, "E"), ("E", "z"): ("z", 1, "E"),
    ("E", "_"): ("_", 1, "Y"),
}
print("1) a^n b^n c^n: di luar kemampuan tata bahasa bebas konteks")
for t in ("abc", "aabbcc", "aabbc", "abcabc"):
    q, n, _ = turing(ANBNCN, t)
    print(f"  {t:<7}: {'terima' if q == 'Y' else 'tolak '} {n:3} langkah")
print("  langkah untuk n = 10, 20, 40:",
      [turing(ANBNCN, "a" * n + "b" * n + "c" * n)[1]
       for n in (10, 20, 40)])

print("\n2) Berang-berang sibuk: berhenti selambat mungkin")
BB = {
    2: "1RB1LB 1LA1RH",
    3: "1RB1RH 1LB0RC 1LC1LA",
    4: "1RB1LB 1LA0LC 1RH1LD 1RD0RA",
}
for n, s in BB.items():
    P = {}
    for q, baris in zip("ABCDE", s.split()):
        for b in (0, 1):
            t = baris[b * 3:b * 3 + 3]
            P[q, "_" if b == 0 else "1"] = (
                "_" if t[0] == "0" else "1", 1 if t[1] == "R" else -1,
                t[2])
    q, langkah, T = turing(P, "")
    print(f"  {n} keadaan: {langkah:4} langkah,"
          f" {sum(v == '1' for v in T.values())} angka 1")

print("\n3) Tidak ada yang tahu apakah selalu berhenti: 3n + 1")


def collatz(n):
    k = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        k += 1
    return k


print("  langkah untuk 26, 27, 28:", [collatz(n) for n in (26, 27, 28)])
print("  terlama di bawah 100.000:", max(range(1, 100000), key=collatz))

print("\n4) Penguji 'pasti berhenti' selalu bisa ditipu")


def lawan(penguji):
    """Bertanya tentang dirinya, lalu berbuat sebaliknya."""
    def nakal():
        if penguji(nakal):
            return "berputar selamanya"      # (disimulasikan)
        return "berhenti"
    return nakal


for nama, p in (("selalu bilang berhenti", lambda f: True),
                ("selalu bilang tidak", lambda f: False)):
    n = lawan(p)
    print(f"  penguji '{nama}': bilang"
          f" {'berhenti' if p(n) else 'berputar'}, nyatanya {n()}")

print("\n5) Yang bisa: batasi langkahnya")
putar = {("A", "_"): ("1", 1, "B"), ("B", "_"): ("1", -1, "A"),
         ("A", "1"): ("1", 1, "B"), ("B", "1"): ("1", -1, "A")}
q, n, _ = turing(putar, "", 1000)
print(f"  setelah {n} langkah: belum berhenti (bukan 'tidak akan')")`
  },

  output: `1) a^n b^n c^n: di luar kemampuan tata bahasa bebas konteks
  abc    : terima   8 langkah
  aabbcc : terima  23 langkah
  aabbc  : tolak   14 langkah
  abcabc : tolak    8 langkah
  langkah untuk n = 10, 20, 40: [431, 1661, 6521]

2) Berang-berang sibuk: berhenti selambat mungkin
  2 keadaan:    6 langkah, 4 angka 1
  3 keadaan:   21 langkah, 5 angka 1
  4 keadaan:  107 langkah, 13 angka 1

3) Tidak ada yang tahu apakah selalu berhenti: 3n + 1
  langkah untuk 26, 27, 28: [10, 111, 18]
  terlama di bawah 100.000: 77031

4) Penguji 'pasti berhenti' selalu bisa ditipu
  penguji 'selalu bilang berhenti': bilang berhenti, nyatanya berputar selamanya
  penguji 'selalu bilang tidak': bilang berputar, nyatanya berhenti

5) Yang bisa: batasi langkahnya
  setelah 1000 langkah: belum berhenti (bukan 'tidak akan')`,

  proyek: [
    {
      nama: 'Kenapa pelatihan jaringan sarafku punya max epoch (praktikum Kecerdasan Buatan)',
      isi: `Program backpropagation praktikumku berhenti karena salah satu dari dua hal: galatnya sudah di bawah target, atau **max epoch** tercapai. Laporannya mencetak alasan mana yang terjadi.

Untuk catatan ini kulatih jaringan XOR dari 300 titik awal acak dengan batas 1.000 epoch. Sebanyak 269 mencapai target dan 31 tidak. Pertanyaannya: apakah yang 31 itu **gagal**, atau hanya **lambat**?

Kunaikkan batasnya menjadi 20.000 epoch:

| Nasib 31 percobaan | Jumlah |
|---|---|
| akhirnya mencapai target | 11 |
| masih belum | 20 |

Yang tercepat menyusul di epoch 1.019, hanya 19 epoch setelah batas lama. Yang terakhir di epoch **19.618**, nyaris menyentuh batas baru. Jadi untuk 20 sisanya aku tetap tidak boleh menulis "tidak akan pernah".

Ini bukan masalah henti yang sesungguhnya: jaringan sekecil ini mungkin saja bisa dianalisis dengan matematika. Tetapi sikap yang tepat sama. Max epoch bukan tanda programnya kurang pintar, melainkan jawaban yang jujur untuk pertanyaan yang tidak bisa dijawab dengan menunggu. Dan laporan yang menulis **alasan** berhentinya jauh lebih berguna daripada yang hanya menulis hasil akhirnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira masalah henti berarti tidak ada program yang bisa dibuktikan berhenti.',
      kenapa: 'Banyak yang bisa, misalnya perulangan dengan batas tetap.',
      benar: 'Sebut "tidak ada satu cara untuk semua program".'
    },
    {
      salah: 'Menyimpulkan program macet karena sudah lama.',
      kenapa: 'Ia mungkin selesai sedetik lagi.',
      benar: 'Tulis "melewati batas waktu".'
    },
    {
      salah: 'Menjanjikan alat pemeriksa tanpa salah.',
      kenapa: 'Teorema Rice melarangnya untuk sifat perilaku.',
      benar: 'Tentukan kesalahan mana yang dipilih: peringatan palsu atau yang terlewat.'
    },
    {
      salah: 'Mengira komputer kuantum bisa menyelesaikan masalah henti.',
      kenapa: 'Ia mengubah kecepatan, bukan apa yang bisa dihitung.',
      benar: 'Bedakan "sulit" dengan "mustahil".'
    }
  ],

  analogi: `Bayangkan seorang peramal yang mengaku **selalu benar** menebak apa yang akan kamu lakukan.

Kamu bertanya: "Apakah aku akan mengangkat tangan?" Kalau ia bilang ya, kamu diam. Kalau ia bilang tidak, kamu angkat tangan. Peramal itu tidak kurang sakti; ia berhadapan dengan orang yang **mendengar ramalannya dulu**. Program nakal melakukan hal yang sama kepada pengujinya.`,

  latihan: [
    'Tulis mesin Turing yang menambah satu pada bilangan biner.',
    'Tunjukkan bahwa "apakah program ini pernah mencetak kata halo?" tidak bisa diputuskan.',
    'Untuk mesin dengan memori terbatas, masalah henti sebenarnya bisa diputuskan. Bagaimana caranya, dan kenapa tidak praktis?',
    'Cari satu tempat di aplikasimu yang seharusnya punya batas waktu tetapi belum.'
  ]
});

TOPICS.push({
  id: 'oto-hierarki',
  judul: 'Hierarki Chomsky, Bentuk Normal, Mealy & Moore',
  kategori: 'oto',
  tag: [
    'hierarki chomsky',
    'CNF',
    'bentuk normal chomsky',
    'GNF',
    'greibach',
    'mesin mealy',
    'mesin moore',
    'rekursi kiri',
    'produksi epsilon'
  ],
  ringkas: 'Peta seluruh kelas bahasa, cara merapikan tata bahasa, dan automata yang menghasilkan keluaran.',
  fungsi: `**Menyatukan semua bab otomata dalam satu peta.**

DFA, pushdown automata, dan mesin Turing bukan tiga hal terpisah. Mereka adalah tingkatan, dan setiap tingkat bisa mengerjakan semua yang di bawahnya.

Terpakai di:

- **Ujian** — mengubah tata bahasa ke CNF dan GNF hampir pasti keluar
- **Algoritma CYK** — hanya bekerja kalau tata bahasanya sudah CNF
- **Rangkaian digital** — mesin Mealy dan Moore
- **Memilih alat** — regex, parser, atau program penuh?`,
  feynman: {
    inti: `Bayangkan empat penjaga pintu dengan ingatan berbeda.

- Yang pertama hanya ingat **satu hal** dalam satu waktu (automata hingga)
- Yang kedua punya **tumpukan piring**: hanya bisa melihat yang teratas (pushdown)
- Yang ketiga punya **papan tulis seukuran pesannya**
- Yang keempat punya **kertas tak terbatas** (Turing)

**Bentuk normal** itu merapikan resep: setiap langkah hanya boleh "gabungkan dua adonan" atau "ambil satu bahan". Masakannya sama, hanya cara menulisnya yang seragam, sehingga mesin mudah mengikutinya.

**Moore dan Mealy**: Moore seperti lampu lalu lintas, warnanya tergantung **keadaan**. Mealy seperti pintu otomatis, bunyinya tergantung keadaan **dan** siapa yang baru lewat.`,
    istilah: [
      {
        awam: 'tumpukan piring',
        teknis: 'stack'
      },
      {
        awam: 'kertas tak terbatas',
        teknis: 'pita mesin Turing'
      },
      {
        awam: 'gabungkan dua atau ambil satu',
        teknis: 'bentuk normal Chomsky'
      },
      {
        awam: 'aturan yang tidak menghasilkan apa-apa',
        teknis: 'produksi epsilon'
      },
      {
        awam: 'aturan yang hanya berganti nama',
        teknis: 'produksi unit'
      },
      {
        awam: 'keluaran menempel di keadaan',
        teknis: 'mesin Moore'
      },
      {
        awam: 'keluaran menempel di panah',
        teknis: 'mesin Mealy'
      }
    ],
    uji: [
      'Kelas mana yang tepat untuk bahasa aⁿbⁿcⁿ, dan kenapa bukan bebas konteks?',
      'Kenapa produksi epsilon harus dihapus sebelum produksi unit?',
      'Kenapa keluaran Moore biasanya satu lebih panjang daripada Mealy?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menempatkan sebuah bahasa di hierarki, dan mengubah tata bahasa kecil menjadi CNF.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tempatkan lima bahasa',
        isi: 'a*b*, aⁿbⁿ, aⁿbⁿcⁿ, palindrom, dan "program yang berhenti".'
      },
      {
        judul: 'Tambahkan simbol awal baru',
        isi: 'Supaya simbol awal tidak pernah muncul di ruas kanan.'
      },
      {
        judul: 'Hapus produksi epsilon',
        isi: 'Cari yang bisa hilang, lalu tulis semua kemungkinan hilang atau tidaknya.'
      },
      {
        judul: 'Hapus produksi unit',
        isi: 'A → B diganti dengan semua isi B.'
      },
      {
        judul: 'Ganti terminal dan pecah yang panjang',
        isi: 'A → aBC menjadi A → XY dengan nama bantuan.'
      },
      {
        judul: 'Uji dengan CYK',
        isi: 'Kalimat yang diterima sebelum dan sesudah harus sama.'
      },
      {
        judul: 'Buat pendeteksi 101',
        isi: 'Sekali dengan Moore, sekali dengan Mealy. Hitung keadaannya.'
      }
    ],
    cek: [
      'Setiap aturan CNF berupa dua variabel atau satu terminal',
      'Bahasa tata bahasanya tidak berubah',
      'Moore dan Mealy menghasilkan tanda di tempat yang sama'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Hierarki Chomsky**

| Tipe | Bahasa | Mesin | Bentuk aturan | Contoh |
|---|---|---|---|---|
| 3 | Regular | automata hingga | A → aB atau A → a | nomor telepon |
| 2 | Bebas konteks | pushdown | A → apa saja | kurung seimbang |
| 1 | Peka konteks | *linear bounded* | ruas kanan tidak lebih pendek | aⁿbⁿcⁿ |
| 0 | Terhitung rekursif | mesin Turing | bebas | masalah henti |

Untuk automata hingga, versi tak deterministik **sama kuat**. Untuk pushdown, versi deterministik **lebih lemah**: palindrom butuh yang tak deterministik.

**CNF**: A → BC atau A → a. Pohon urainya biner, dan kalimat sepanjang n selalu memakai tepat **2n − 1** langkah.

**GNF** (Greibach): A → aα, selalu diawali terminal. Setiap langkah memakan satu huruf, jadi mudah diubah menjadi pushdown automata. Kalimat sepanjang n memakai tepat **n** langkah.

**Menghapus rekursi kiri** (perlu untuk GNF dan pengurai turun):

\`A → Aα | β\` menjadi \`A → βA′\` dan \`A′ → αA′ | ε\`

**Mealy dan Moore**

| | Moore | Mealy |
|---|---|---|
| Keluaran dari | keadaan | keadaan dan masukan |
| Jumlah keadaan | sama atau lebih banyak | sama atau lebih sedikit |
| Bereaksi | satu detak kemudian | seketika |
| Panjang keluaran | n + 1 | n |

Keduanya sama kuat dan bisa saling diubah.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def moore(s):
    pindah = {("A", "1"): "B", ("A", "0"): "A", ("B", "1"): "B", ("B", "0"): "C", ("C", "1"): "D", ("C", "0"): "A", ("D", "1"): "B", ("D", "0"): "C"}
    q, k = "A", "0"
    for c in s: q = pindah[q, c]; k += "1" if q == "D" else "0"
    return k
def mealy(s):
    pindah = {("A", "1"): ("B", "0"), ("A", "0"): ("A", "0"), ("B", "1"): ("B", "0"), ("B", "0"): ("C", "0"), ("C", "1"): ("B", "1"), ("C", "0"): ("A", "0")}
    q, k = "A", ""
    for c in s: q, o = pindah[q, c]; k += o
    return k
print("masukan  1101011\nMoore  ", moore("1101011"), "\nMealy   ", mealy("1101011"))`,
      penjelasan: `Keduanya menandai setiap kemunculan 101, termasuk yang bertumpuk.

Moore butuh keadaan tambahan D yang artinya "baru saja ketemu". Mealy tidak perlu, karena tandanya menempel di panah dari C.

Angka pertama Moore adalah keluaran keadaan awal, sebelum ada masukan. Kalau dibuang, hasilnya sama persis dengan Mealy.`
    }
  ],
  kode: {
    python: String.raw`from itertools import product

def ke_cnf(G, awal):
    G = {k: {tuple(p) for p in v} for k, v in G.items()}
    G = {"S0": {(awal,)}, **G}
    # 1. epsilon
    hilang = set()
    while baru := {k for k, v in G.items() if k not in hilang and any(all(s in hilang for s in p) for p in v)}:
        hilang |= baru
    for k in G:
        hasil = set()
        for p in G[k]:
            for pakai in product(*[(0, 1) if s in hilang else (1,) for s in p]):
                hasil.add(tuple(s for s, u in zip(p, pakai) if u))
        G[k] = {p for p in hasil if p or k == "S0"}
    # 2. unit
    while unit := [(k, p) for k in G for p in G[k] if len(p) == 1 and p[0] in G]:
        k, p = unit[0]; G[k].discard(p)
        G[k] |= {q for q in G[p[0]] if q != (k,) and q}
    # 3. terminal di aturan panjang, lalu 4. pecah menjadi dua-dua
    T, n = {}, 0
    for k in list(G):
        baru = set()
        for p in sorted(G[k]):
            if len(p) > 1:
                p = [s if s in G else T.setdefault(s, "T" + s) for s in p]
                while len(p) > 2:
                    ada = next((x for x in T if T[x][0] == "Y" and x == tuple(p[-2:])), None)
                    if ada is None: n += 1; T[tuple(p[-2:])] = "Y%d" % n
                    p[-2:] = [T[tuple(p[-2:])]]
            baru.add(tuple(p))
        G[k] = baru
    for s, nama in T.items(): G[nama] = {s if isinstance(s, tuple) else (s,)}
    dipakai, antre = {"S0"}, ["S0"]                       # buang yang tak terjangkau
    while antre:
        for p in G[antre.pop()]:
            for s in p:
                if s in G and s not in dipakai: dipakai.add(s); antre.append(s)
    return {k: v for k, v in G.items() if k in dipakai}

def cyk(G, w):
    if not w: return () in G["S0"]
    n = len(w); t = [[set() for _ in range(n + 1)] for _ in range(n)]
    for i, c in enumerate(w): t[i][1] = {k for k, v in G.items() if (c,) in v}
    for p in range(2, n + 1):
        for i in range(n - p + 1):
            for b in range(1, p):
                t[i][p] |= {k for k, v in G.items() for q in v if len(q) == 2 and q[0] in t[i][b] and q[1] in t[i + b][p - b]}
    return "S0" in t[0][n]

# S -> a S b | A ;  A -> c A | epsilon     menghasilkan a^n c^m b^n
C = ke_cnf({"S": ["aSb", "A"], "A": ["cA", ""]}, "S")
print("== CNF ==")
for k, v in C.items(): print(k.ljust(3), "->", " | ".join(" ".join(p) or "eps" for p in sorted(v)))
print("bentuknya sah:", all(p == () and k == "S0" or len(p) == 1 and p[0] not in C or len(p) == 2 and p[0] in C and p[1] in C for k, v in C.items() for p in v))

def milik(w):
    n = 0
    while w[:1] == "a" and w[-1:] == "b": w = w[1:-1]; n += 1
    return set(w) <= {"c"}
kata = ["".join(p) for n in range(7) for p in product("abc", repeat=n)]
beda = [w for w in kata if cyk(C, w) != milik(w)]
print("diuji pada", len(kata), "kata, yang berbeda:", len(beda), "| contoh diterima:", [w for w in kata if cyk(C, w)][:9])

# ---------- Menghapus rekursi kiri ----------
def tanpa_kiri(A, aturan):
    al = [p[1:] for p in aturan if p[0] == A]; be = [p for p in aturan if p[0] != A]
    return {A: [b + [A + "'"] for b in be], A + "'": [a + [A + "'"] for a in al] + [["eps"]]}
print("\n== Rekursi kiri ==\nE -> E + T | E - T | T   menjadi")
for k, v in tanpa_kiri("E", [["E", "+", "T"], ["E", "-", "T"], ["T"]]).items():
    print(k.ljust(2), "->", " | ".join(" ".join(p) for p in v))`
  },
  output: `== CNF ==
S0  -> eps | Ta Tb | Ta Y1 | Tc A | c
S   -> Ta Tb | Ta Y1 | Tc A | c
A   -> Tc A | c
Ta  -> a
Tb  -> b
Y1  -> S Tb
Tc  -> c
bentuknya sah: True
diuji pada 1093 kata, yang berbeda: 0 | contoh diterima: ['', 'c', 'ab', 'cc', 'acb', 'ccc', 'aabb', 'accb', 'cccc']

== Rekursi kiri ==
E -> E + T | E - T | T   menjadi
E  -> T E'
E' -> + T E' | - T E' | eps`,
  proyek: [
    {
      nama: 'Lampu merah yang ternyata mesin Moore (percobaan untuk catatan ini)',
      isi: `Halaman Pemrograman Waktu Nyata dan Game di situs ini memakai mesin keadaan tanpa menyebut jenisnya. Sekarang keduanya punya nama. Lampu lalu lintas adalah **Moore**, karena warnanya melekat pada keadaan. Musuh yang berteriak tepat saat melihat pemain adalah **Mealy**, karena teriakannya melekat pada peristiwa.

Untuk CNF, aku menguji semua kata sampai enam huruf, bukan hanya beberapa contoh. Kesalahan urutan penghapusan epsilon hampir selalu baru terlihat di kata yang sangat pendek.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menghapus produksi unit sebelum epsilon.',
      kenapa: 'Penghapusan epsilon bisa melahirkan produksi unit yang baru.',
      benar: 'Urutannya: simbol awal, epsilon, unit, terminal, pecah.'
    },
    {
      salah: 'Menganggap bahasa yang lebih tinggi "lebih baik".',
      kenapa: 'Makin kuat mesinnya, makin sedikit yang bisa dipastikan. Untuk mesin Turing, berhenti atau tidaknya saja tidak bisa diputuskan.',
      benar: 'Pakai tingkat terendah yang cukup.'
    },
    {
      salah: 'Lupa kemungkinan "tidak hilang" saat menghapus epsilon.',
      kenapa: 'Kalimat yang memakai simbol itu ikut lenyap dari bahasanya.',
      benar: 'Tulis semua gabungan: hilang dan tidak hilang.'
    }
  ],
  analogi: `**Hierarki** seperti alat dapur. Gunting cukup untuk membuka bungkus. Pisau bisa melakukan yang dilakukan gunting dan lebih banyak lagi. Dapur lengkap bisa semuanya, tetapi tidak ada yang bisa menjamin kapan masakannya selesai.

**CNF** seperti menulis resep hanya dengan dua jenis kalimat: "campur A dan B" dan "ambil gula". Resepnya jadi panjang, tetapi robot paling bodoh pun bisa mengikutinya.`,
  latihan: [
    'Ubah S → aSa | bSb | ε menjadi CNF.',
    'Ubah A → Ab | c menjadi tanpa rekursi kiri, lalu tulis tiga kata yang dihasilkannya.',
    'Gambar mesin Mealy yang mengeluarkan 1 setiap kali jumlah angka 1 genap.',
    'Tempatkan di hierarki: HTML yang tag-nya bersarang, dan kata sandi minimal 8 huruf.'
  ]
});

TOPICS.push({
  id: 'oto-pengurai-lr',
  judul: 'FIRST, FOLLOW, LL(1), LR & Kode Antara',
  kategori: 'oto',
  tag: [
    'FIRST',
    'FOLLOW',
    'LL(1)',
    'LR',
    'shift-reduce',
    'tabel urai',
    'analisis semantik',
    'kode antara',
    'kode tiga alamat',
    'tabel simbol'
  ],
  ringkas: 'Bagaimana kompilator mengurai tanpa menebak, lalu mengubah pohon menjadi instruksi.',
  fungsi: `**Bagian mata kuliah kompilasi yang tersisa setelah pemindai dan pengurai turun rekursif.**

Terpakai di:

- **Ujian** — menghitung FIRST dan FOLLOW, lalu mengisi tabel LL(1)
- **Alat pembuat pengurai** — Bison memakai LALR, ANTLR memakai keluarga LL
- **Membaca pesan galat** — "shift/reduce conflict" jadi masuk akal
- **Optimasi** — kenapa kode tiga alamat memudahkan perbaikan`,
  feynman: {
    inti: `**LL(1)**: membaca kalimat sambil **menebak jenisnya dari kata pertama**. "Apakah..." pasti pertanyaan. **FIRST** adalah daftar kata yang bisa membuka sebuah bagian. **FOLLOW** adalah daftar kata yang bisa datang **setelah** bagian itu selesai, berguna saat bagiannya kosong.

**LR**: tidak menebak. Kumpulkan dulu kata-katanya di atas meja (*shift*). Begitu tumpukannya membentuk sesuatu yang utuh, satukan (*reduce*).

**Analisis semantik**: "Meja itu memakan kuda" benar tata bahasanya, tetapi ngawur maknanya.

**Kode antara**: hitungan panjang dipecah menjadi langkah-langkah kecil, satu operasi setiap baris.`,
    istilah: [
      {
        awam: 'kata pembuka yang mungkin',
        teknis: 'FIRST'
      },
      {
        awam: 'kata yang bisa datang sesudahnya',
        teknis: 'FOLLOW'
      },
      {
        awam: 'menaruh di meja',
        teknis: 'shift'
      },
      {
        awam: 'menyatukan tumpukan',
        teknis: 'reduce'
      },
      {
        awam: 'benar tata bahasa tapi ngawur',
        teknis: 'galat semantik'
      },
      {
        awam: 'satu operasi per baris',
        teknis: 'kode tiga alamat'
      }
    ],
    uji: [
      'Kapan FOLLOW dipakai untuk mengisi tabel LL(1)?',
      'Kenapa LR bisa menerima rekursi kiri, sedangkan LL tidak?',
      'Sebutkan dua galat yang hanya bisa ditemukan di tahap semantik.'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung FIRST dan FOLLOW, mengisi tabel LL(1), dan menelusuri pengurai LR dengan tangan.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hapus rekursi kiri dulu',
        isi: 'E → E + T menjadi E → T E′.'
      },
      {
        judul: 'Hitung FIRST',
        isi: 'Mulai dari yang ruas kanannya diawali terminal.'
      },
      {
        judul: 'Hitung FOLLOW',
        isi: 'Taruh $ di simbol awal. Untuk A → αBβ, tambahkan FIRST(β) ke FOLLOW(B).'
      },
      {
        judul: 'Isi tabelnya',
        isi: 'Dua isi dalam satu kotak berarti bukan LL(1).'
      },
      {
        judul: 'Telusuri dengan tumpukan',
        isi: 'Kalimat: id + id * id.'
      },
      {
        judul: 'Bandingkan dengan geser-satukan',
        isi: 'Tulis tumpukan dan sisa masukan setiap langkah.'
      },
      {
        judul: 'Tulis kode tiga alamat',
        isi: 'Untuk a = b + c * 2.'
      }
    ],
    cek: [
      'Tidak ada kotak tabel berisi dua aturan',
      'Perkalian disatukan sebelum penjumlahan',
      'Variabel yang belum dideklarasikan ditolak'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Aturan FOLLOW**

- $ ada di FOLLOW(simbol awal)
- A → αBβ: tambahkan FIRST(β) tanpa ε ke FOLLOW(B)
- A → αB, atau β bisa kosong: tambahkan FOLLOW(A) ke FOLLOW(B)

**Mengisi tabel LL(1)**, untuk A → α:

- Setiap terminal di FIRST(α): isi M[A, terminal]
- Kalau α bisa kosong: isi juga untuk setiap terminal di FOLLOW(A)

**LL dan LR**

| | LL(1) | LR(1) |
|---|---|---|
| Membangun pohon | dari akar | dari daun |
| Rekursi kiri | tidak boleh | boleh |
| Tata bahasa yang bisa | lebih sedikit | lebih banyak |
| Ditulis tangan | mudah | hampir tidak pernah |
| Pesan galat | mudah dibuat jelas | lebih sulit |

Urutan kekuatan: LR(0) < SLR < LALR < LR(1).

**Dua bentrokan LR**

- **Shift/reduce**: contoh klasiknya *dangling else*
- **Reduce/reduce**: dua aturan cocok sekaligus, biasanya tata bahasanya yang salah

**Tahap sesudah pengurai**

- **Tabel simbol**: nama, tipe, dan cakupan
- **Semantik**: tipe cocok? sudah dideklarasikan? jumlah argumennya benar?
- **Kode antara**: \`t1 = c * 2\`, lalu \`t2 = b + t1\`
- **Optimasi**: hitung konstanta di muka, buang yang tidak terpakai, jangan hitung dua kali
- **Kode mesin**: memilih register`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def tiga_alamat(p, kode):
    if not isinstance(p, tuple): return p
    o, a, b = p[0], tiga_alamat(p[1], kode), tiga_alamat(p[2], kode)
    kode.append((f"t{len(kode) + 1}", a, o, b))
    return kode[-1][0]

kode = []
hasil = tiga_alamat(("+", "b", ("*", "c", 2)), kode)
for t, a, o, b in kode: print(t, "=", a, o, b)
print("a =", hasil)`,
      penjelasan: `Perkaliannya keluar lebih dulu, padahal di teks ia tertulis di belakang. Prioritas operator sudah diselesaikan oleh **bentuk pohonnya**, bukan oleh tahap ini.

Setiap baris punya paling banyak satu operator. Bentuk seragam ini yang membuat optimasi mudah: dua baris dengan ruas kanan yang sama langsung terlihat.`
    }
  ],
  kode: {
    python: String.raw`# ---------- Tata bahasa ekspresi tanpa rekursi kiri ----------
G = {"E": [["T", "E'"]], "E'": [["+", "T", "E'"], []], "T": [["F", "T'"]], "T'": [["*", "F", "T'"], []], "F": [["(", "E", ")"], ["id"]]}

def first_urut(alfa, F):
    hasil = set()
    for s in alfa:
        f = F[s] if s in G else {s}
        hasil |= f - {"eps"}
        if "eps" not in f: return hasil
    return hasil | {"eps"}
F = {k: set() for k in G}; L = {k: set() for k in G}; L["E"].add("$")
def ulang(langkah):
    while True:
        lama = str([sorted(x) for x in [*F.values(), *L.values()]])
        langkah()
        if lama == str([sorted(x) for x in [*F.values(), *L.values()]]): return
def isi_first():
    for A, v in G.items():
        for p in v: F[A] |= first_urut(p, F)
def isi_follow():
    for A, v in G.items():
        for p in v:
            for i, B in enumerate(p):
                if B in G:
                    f = first_urut(p[i + 1:], F)
                    L[B] |= f - {"eps"} | (L[A] if "eps" in f else set())
ulang(isi_first); ulang(isi_follow)
print("== FIRST dan FOLLOW ==")
for A in G: print(A.ljust(3), "FIRST", str(sorted(F[A])).ljust(16), "FOLLOW", sorted(L[A]))

M, bentrok = {}, 0
for A, v in G.items():
    for p in v:
        f = first_urut(p, F)
        for t in f - {"eps"} | (L[A] if "eps" in f else set()):
            bentrok += (A, t) in M; M[A, t] = p
print("isi tabel:", len(M), "kotak, bentrok:", bentrok)

def ll1(masuk):
    tumpuk, i, n = ["$", "E"], 0, 0
    masuk = masuk.split() + ["$"]
    while tumpuk:
        X = tumpuk.pop(); n += 1
        if X in G:
            if (X, masuk[i]) not in M: return "ditolak di '%s', yang diharapkan: %s" % (masuk[i], sorted(t for A, t in M if A == X))
            tumpuk += M[X, masuk[i]][::-1]
        elif X == masuk[i]: i += 1
        else: return "ditolak di '%s', yang diharapkan: ['%s']" % (masuk[i], X)
    return "diterima, %d langkah" % n
print("\n== LL(1) ==")
for s in ("id + id * id", "( id + id ) * id", "id + * id", "( id"): print(s.ljust(17), ll1(s))

# ---------- Geser-satukan dengan prioritas ----------
print("\n== Geser dan satukan: b + c * 2 ==")
def geser(t):
    PR, nilai, op, no = {"+": 1, "*": 2}, [], [], 0
    def satukan():
        nonlocal no
        b, a, o = nilai.pop(), nilai.pop(), op.pop(); no += 1
        print("satukan: t%d = %s %s %s" % (no, a, o, b)); nilai.append("t%d" % no)
    for x in t.split():
        if x in PR:
            while op and PR[op[-1]] >= PR[x]: satukan()
            op.append(x)
        else: nilai.append(x)
        print("geser  ", x, "| nilai", nilai, "operator", op)
    while op: satukan()
geser("b + c * 2")

# ---------- Semantik ----------
print("\n== Semantik ==")
SIMBOL = {"umur": "int", "nama": "str"}
def tipe(p):
    if isinstance(p, tuple):
        a, b = tipe(p[1]), tipe(p[2])
        if a != b: raise TypeError("tidak bisa %s %s %s" % (a, p[0], b))
        return a
    if isinstance(p, int): return "int"
    if p not in SIMBOL: raise NameError("'%s' belum dideklarasikan" % p)
    return SIMBOL[p]
for p in (("+", "umur", 1), ("+", "umur", "nama"), ("*", "tinggi", 2)):
    try: print(p, "->", tipe(p))
    except (TypeError, NameError) as e: print(p, "->", e)`
  },
  output: `== FIRST dan FOLLOW ==
E   FIRST ['(', 'id']      FOLLOW ['$', ')']
E'  FIRST ['+', 'eps']     FOLLOW ['$', ')']
T   FIRST ['(', 'id']      FOLLOW ['$', ')', '+']
T'  FIRST ['*', 'eps']     FOLLOW ['$', ')', '+']
F   FIRST ['(', 'id']      FOLLOW ['$', ')', '*', '+']
isi tabel: 13 kotak, bentrok: 0

== LL(1) ==
id + id * id      diterima, 17 langkah
( id + id ) * id  diterima, 24 langkah
id + * id         ditolak di '*', yang diharapkan: ['(', 'id']
( id              ditolak di '$', yang diharapkan: [')']

== Geser dan satukan: b + c * 2 ==
geser   b | nilai ['b'] operator []
geser   + | nilai ['b'] operator ['+']
geser   c | nilai ['b', 'c'] operator ['+']
geser   * | nilai ['b', 'c'] operator ['+', '*']
geser   2 | nilai ['b', 'c', '2'] operator ['+', '*']
satukan: t1 = c * 2
satukan: t2 = b + t1

== Semantik ==
('+', 'umur', 1) -> int
('+', 'umur', 'nama') -> tidak bisa int + str
('*', 'tinggi', 2) -> 'tinggi' belum dideklarasikan`,
  proyek: [
    {
      nama: 'Pesan galat yang membantu (percobaan untuk catatan ini)',
      isi: `Yang paling kusukai dari tabel LL(1) bukan kecepatannya, melainkan pesan galatnya. Karena tabel tahu apa saja yang **boleh** muncul, program bisa berkata "yang diharapkan: ( atau id", bukan hanya "syntax error".

Aku jadi mengerti kenapa pesan galat PHP dan Python sering menyebut token yang diharapkan. Itu bukan tebakan, melainkan isi satu baris tabel.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menghitung FIRST dan FOLLOW hanya satu putaran.',
      kenapa: 'Isi satu himpunan bergantung pada himpunan lain yang belum lengkap.',
      benar: 'Ulangi sampai tidak ada yang berubah.'
    },
    {
      salah: 'Memasukkan ε ke dalam FOLLOW.',
      kenapa: 'FOLLOW berisi token yang benar-benar datang. Kekosongan bukan token.',
      benar: 'Kalau sesudahnya bisa kosong, tambahkan FOLLOW milik induknya.'
    },
    {
      salah: 'Menyelesaikan bentrokan dengan mengacak urutan aturan.',
      kenapa: 'Alatnya memilih diam-diam, dan artinya bisa berbeda dari maksudmu.',
      benar: 'Perbaiki tata bahasanya, atau nyatakan prioritasnya secara jelas.'
    }
  ],
  analogi: `Menyusun lemari dari kotak kiriman.

**LL**: baca judul di buku petunjuk, lalu tahu persis bagian apa yang harus muncul berikutnya. **LR**: keluarkan bagian satu per satu ke lantai. Begitu terlihat empat kaki dan satu papan, rakit menjadi meja, lalu teruskan.

**Semantik** adalah saat kamu sadar semua baut terpasang benar, tetapi pintunya menghadap ke dinding.`,
  latihan: [
    'Hitung FIRST dan FOLLOW untuk S → aSb | ε.',
    'Tunjukkan bahwa S → aB | aC bukan LL(1), lalu perbaiki dengan memfaktorkan kiri.',
    'Tulis kode tiga alamat untuk x = (a + b) * (a + b), lalu hilangkan perhitungan yang berulang.',
    'Tambahkan pengurangan ke tata bahasanya. Kotak tabel mana yang bertambah?'
  ]
});
