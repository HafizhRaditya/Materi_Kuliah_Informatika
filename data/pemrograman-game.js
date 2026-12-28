/* ============================================================
   pemrograman-game.js — materi Pemrograman Game
   (mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah pilihan ini (IF21A10, 2 SKS) BELUM diambil, jadi
   belum ada slide atau RPS dosen. Kerangkanya disusun dari
   pokok bahasan yang lazim di mata kuliah pemrograman game
   dan dari rujukan berikut:

     - Robert Nystrom, Game Programming Patterns (pola Game
       Loop, Update Method, State)
     - Glenn Fiedler, "Fix Your Timestep!" (langkah tetap
       dengan akumulator)
     - Christer Ericson, Real-Time Collision Detection
     - Hunicke, LeBlanc & Zubek (2004), kerangka MDA
     - Csikszentmihalyi, konsep flow

   Semua contoh dari proyek memakai game ular Java Swing dari
   mata kuliah PBO. Untuk catatan ini, method asli GamePanel
   (move, checkApple, checkCollisions, newApple, dan penangan
   tombolnya) dikompilasi dan dijalankan tanpa layar dengan
   JDK 17. Setiap angka dan perilaku yang disebut di bagian
   "Dari Proyekku" berasal dari hasil jalannya. Contoh kode di
   setiap topik ditulis dalam Python murni tanpa pustaka game,
   supaya logikanya bisa diikuti tanpa jendela grafis. Isi
   `output` disalin dari hasil eksekusinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Animasi Sprite, 3D, ECS & Multipemain
   ============================================================ */

TOPICS.push({
  id: 'game-loop',
  judul: 'Game Loop, Tik & Waktu',
  kategori: 'game',
  tag: ['game loop', 'update', 'render', 'fps', 'delta time', 'fixed timestep', 'akumulator', 'Swing Timer'],
  ringkas: 'Setiap game adalah perulangan yang membaca input, memperbarui dunia, lalu menggambarnya; cara perulangan itu memperlakukan waktu menentukan apakah game berjalan sama di komputer lambat dan cepat.',

  fungsi: `**Menyusun perulangan utama game agar gerakan dan fisika tidak bergantung pada kecepatan komputer pemain.**

Terpakai di:

- **Semua game real-time** — dari game ular sampai game 3D
- **Engine seperti Unity dan Godot** — \`Update\` dan \`_process\` per frame, \`FixedUpdate\` dan \`_physics_process\` untuk fisika dengan langkah tetap
- **Simulasi dan animasi** — visualisasi, robotika, aplikasi interaktif
- **Game multipemain** — server dan klien harus menghitung dunia yang sama

Bug klasik pemula adalah game yang berjalan dua kali lebih cepat di monitor 120 Hz, atau karakter yang melompat lebih tinggi ketika fps turun.`,

  feynman: {
    inti: `Game loop seperti **jantung yang berdetak**. Setiap detak melakukan tiga hal: dengarkan pemain (input), majukan dunia sedikit (update), lalu gambar hasilnya (render). Kalau detaknya 60 kali per detik, kita menyebutnya 60 fps.

Masalahnya, detak setiap komputer berbeda. Kalau setiap detak memindahkan karakter 2 piksel, di komputer yang berdetak 144 kali per detik karakternya hampir lima kali lebih cepat daripada di komputer 30 fps. Solusinya: majukan dunia **sesuai waktu yang benar-benar berlalu**, bukan sesuai jumlah detak.

Untuk fisika ada cara yang lebih rapi. Waktu yang berlalu ditabung, lalu dunia dimajukan dalam **potongan waktu yang selalu sama**, misalnya 1/60 detik. Komputer lambat memajukan beberapa potongan sekaligus, komputer cepat kadang tidak memajukan apa pun, tetapi hasilnya sama di mana-mana.`,
    istilah: [
      { awam: 'satu detak jantung game', teknis: 'satu iterasi game loop / frame / tik' },
      { awam: 'lama satu detak', teknis: 'delta time (dt)' },
      { awam: 'menabung waktu lalu membelanjakannya per potongan', teknis: 'fixed timestep dengan akumulator' },
      { awam: 'menggambar ulang layar', teknis: 'render' },
      { awam: 'detak per detik', teknis: 'fps / tick rate' }
    ],
    uji: [
      'Kenapa memindahkan objek "2 piksel per frame" membuat game berjalan berbeda di komputer berbeda?',
      'Kenapa tinggi lompatan ikut berubah walaupun gerakannya sudah dikali delta time?',
      'Di game ular PBO, berapa langkah per detik yang dijalankan ular, dan dari mana angka itu berasal?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis game loop dengan langkah tetap dan membuktikan bahwa hasil fisikanya sama pada fps yang berbeda.',
    alat: ['Python 3 (pygame opsional)', 'atau Java Swing', 'atau engine seperti Godot / Unity'],
    langkah: [
      { judul: 'Pisahkan update dan render',
        isi: `Tulis dua fungsi: \`update(dt)\` yang hanya mengubah keadaan dunia, dan \`render()\` yang hanya menggambar. Jangan mengubah posisi di dalam kode menggambar.` },
      { judul: 'Ukur waktu yang berlalu',
        isi: `Di awal setiap frame, ambil waktu sekarang dengan jam monoton, misalnya \`time.perf_counter()\` atau \`System.nanoTime()\`. Selisihnya dengan frame sebelumnya adalah \`dt\`.` },
      { judul: 'Tabung waktunya',
        isi: `Tambahkan \`dt\` ke akumulator. Selama akumulator ≥ 1/60 detik, panggil \`update(1/60)\` lalu kurangi akumulator. Batasi jumlah update per frame, misalnya 5, agar game tidak terjebak mengejar waktu setelah terhenti lama.` },
      { judul: 'Uji dengan fps berbeda',
        isi: `Batasi render ke 30, 60, lalu 144 fps. Catat tinggi lompatan atau jarak tempuh. Dengan langkah tetap, hasilnya harus sama.` },
      { judul: 'Haluskan tampilan (opsional)',
        isi: `Sisa akumulator dibagi langkah tetap menghasilkan \`alpha\` antara 0 dan 1. Gambar objek di posisi interpolasi antara keadaan sebelumnya dan keadaan sekarang supaya gerakan tetap halus di monitor ber-refresh tinggi.` }
    ],
    cek: [
      'Update dan render ada di fungsi terpisah',
      'Gerakan memakai waktu, bukan jumlah frame',
      'Fisika maju dengan langkah tetap lewat akumulator',
      'Hasil uji pada 30, 60, dan 144 fps sama'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga cara memperlakukan waktu',

  konsep: `
**Struktur dasar**

Setiap iterasi game loop menjalankan tiga tahap:

1. **Proses input** — baca tombol, mouse, sentuhan, atau pesan jaringan
2. **Update** — majukan keadaan dunia: posisi, fisika, AI, skor
3. **Render** — gambar keadaan dunia ke layar

**Tiga cara memajukan waktu**

| Cara | Rumus | Kelebihan | Masalah |
|---|---|---|---|
| Per frame | x += 2 | paling sederhana | kecepatan game bergantung pada fps |
| Delta time variabel | x += v · dt | kecepatan sama di semua fps | hasil fisika tetap sedikit berbeda; dt besar bisa membuat objek menembus dinding |
| Langkah tetap + akumulator | update(1/60) diulang sesuai waktu yang terkumpul | fisika deterministik dan stabil | butuh interpolasi agar tampilan halus |

**Kenapa delta time saja belum cukup untuk fisika**

Integrasi numerik seperti Euler menghitung kecepatan dan posisi dalam langkah-langkah diskret. Makin besar langkahnya, makin besar penyimpangannya dari rumus fisika sebenarnya. Hasilnya, karakter melompat lebih rendah di fps rendah dan lebih tinggi di fps tinggi, sehingga sebuah lompatan bisa mustahil dilakukan di komputer tertentu.

**Langkah tetap dengan akumulator**

Waktu nyata yang berlalu ditabung. Selama tabungan cukup untuk satu langkah tetap, dunia dimajukan satu langkah. Sisa yang belum cukup disimpan untuk frame berikutnya. Teknik ini dipopulerkan artikel Glenn Fiedler, "Fix Your Timestep!", dan dipakai di banyak engine sebagai langkah fisika tetap.

**Loop berbasis timer**

Di Java Swing, game sederhana sering memakai \`javax.swing.Timer\`, yang memanggil \`actionPerformed\` di thread tampilan (EDT) setiap sekian milidetik. Ini praktis untuk game berbasis grid. Ada dua catatan:

- Kalau thread tampilan sedang sibuk, event timer yang tertunda **digabung** (perilaku *coalesce* bawaan), sehingga game melambat, bukan mengejar.
- Panggilan \`repaint()\` hanya meminta penggambaran ulang. Swing yang menentukan kapan menggambar, dan beberapa permintaan bisa digabung menjadi satu.

Untuk game ber-fps tinggi, perulangan khusus di thread sendiri dengan langkah tetap memberi kendali yang lebih baik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`LANGKAH = 1 / 60
akumulator = 0.0
sebelum = jam()

selama game berjalan:
    sekarang = jam()
    dt = min(sekarang - sebelum, 0.25)   # cegah lompatan waktu raksasa
    sebelum = sekarang
    akumulator += dt

    proses_input()
    selama akumulator >= LANGKAH:
        keadaan_lama = salin(keadaan)
        update(keadaan, LANGKAH)         # fisika SELALU maju 1/60 detik
        akumulator -= LANGKAH

    alpha = akumulator / LANGKAH
    render(campur(keadaan_lama, keadaan, alpha))
`,
      penjelasan: `
Contoh kode di bawah mensimulasikan ketiga cara tanpa jendela grafis.

**Bagian 1**: dalam 2 detik, objek yang dipindahkan "2 piksel per frame" menempuh 120 px di 30 fps, 240 px di 60 fps, dan 576 px di 144 fps. Dengan delta time, ketiganya menempuh 240 px.

**Bagian 2**: lompatan dengan kecepatan awal 450 px/detik dan gravitasi 900 px/detik² secara teori mencapai 112,5 px. Dengan delta time variabel, puncaknya 101,2 px di 20 fps dan 110,9 px di 144 fps. Selisih sekitar 10 px itu bisa menentukan apakah pemain sampai ke sebuah pijakan.

**Bagian 3**: dengan langkah tetap 1/60 detik, puncaknya 108,8 px di layar 30 fps, 144 fps, dan fps yang naik turun. Hasilnya tidak tepat sama dengan teori, tetapi **sama di semua komputer**, dan itu yang penting untuk desain level. Jumlah update fisika di layar 144 fps 119, bukan 120, karena sisa akumulator belum cukup untuk satu langkah lagi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tiga cara memajukan waktu di game loop
# (simulasi tanpa layar; angka REKAAN)
# ============================================

KECEPATAN = 120.0      # piksel per detik
GRAVITASI = 900.0      # piksel per detik^2
LOMPAT = 450.0         # kecepatan awal ke atas
DURASI = 2.0           # detik yang disimulasikan


def per_frame(fps):
    # SALAH: tambah tetap 2 piksel setiap frame
    x = 0.0
    for _ in range(int(DURASI * fps)):
        x += 2.0
    return x


def delta_time(fps):
    # tambah sesuai lamanya frame
    x, dt = 0.0, 1.0 / fps
    for _ in range(int(DURASI * fps)):
        x += KECEPATAN * dt
    return x


print("--- 1. jarak tempuh dalam 2 detik ---")
print(f"{'fps':>5}{'per frame':>12}{'delta time':>13}")
for fps in (30, 60, 144):
    print(f"{fps:>5}{per_frame(fps):>10.0f} px{delta_time(fps):>11.0f} px")
print()


# --------------------------------------------
# 2. Lompatan dengan delta time berubah-ubah:
#    tinggi puncak ikut bergantung pada fps
# --------------------------------------------
def puncak(dt):
    y, v, tinggi = 0.0, LOMPAT, 0.0
    while True:
        v -= GRAVITASI * dt          # Euler semi-implisit
        y += v * dt
        tinggi = max(tinggi, y)
        if y <= 0:
            return tinggi


teori = LOMPAT ** 2 / (2 * GRAVITASI)
print("--- 2. tinggi lompatan (teori", f"{teori:.1f} px) ---")
for fps in (20, 30, 60, 144):
    print(f"dt = 1/{fps:<4} -> puncak {puncak(1 / fps):6.1f} px")
print()


# --------------------------------------------
# 3. Langkah tetap + akumulator: fisika selalu
#    maju 1/60 detik, berapa pun fps layarnya
# --------------------------------------------
def langkah_tetap(frame_dt_list, langkah=1 / 60):
    akumulator, update = 0.0, 0
    y, v, tinggi = 0.0, LOMPAT, 0.0
    for frame_dt in frame_dt_list:
        akumulator += frame_dt
        while akumulator >= langkah:
            v -= GRAVITASI * langkah
            y += v * langkah
            tinggi = max(tinggi, y)
            akumulator -= langkah
            update += 1
    return tinggi, update


tidak_rata = [1 / 144, 1 / 30, 1 / 90, 1 / 20, 1 / 60] * 17      # fps naik turun, sekitar 2 detik
print("--- 3. langkah tetap 1/60 detik ---")
for nama, frames in (("layar 30 fps", [1 / 30] * 60),
                     ("layar 144 fps", [1 / 144] * 288),
                     ("fps naik turun", tidak_rata)):
    t, u = langkah_tetap(frames)
    print(f"{nama:<16} puncak {t:6.1f} px  ({u} update fisika)")`
  },

  output: `--- 1. jarak tempuh dalam 2 detik ---
  fps   per frame   delta time
   30       120 px        240 px
   60       240 px        240 px
  144       576 px        240 px

--- 2. tinggi lompatan (teori 112.5 px) ---
dt = 1/20   -> puncak  101.2 px
dt = 1/30   -> puncak  105.0 px
dt = 1/60   -> puncak  108.8 px
dt = 1/144  -> puncak  110.9 px

--- 3. langkah tetap 1/60 detik ---
layar 30 fps     puncak  108.8 px  (120 update fisika)
layar 144 fps    puncak  108.8 px  (119 update fisika)
fps naik turun   puncak  108.8 px  (120 update fisika)`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Game loop game ular ini adalah \`javax.swing.Timer\` dengan \`DELAY = 200\`. Setiap 200 ms, \`actionPerformed\` memanggil \`move()\`, \`checkApple()\`, dan \`checkCollisions()\`, lalu \`repaint()\`. Jadi game ini memakai **langkah tetap**: ular selalu maju tepat satu sel (50 px) per tik, atau 5 sel per detik, berapa pun kecepatan komputernya.

Untuk game berbasis grid, ini pilihan yang tepat. Tidak ada fisika kontinu yang bisa menyimpang, dan setiap tik menghasilkan keadaan yang sama di semua komputer.

Ada tiga hal yang bisa dikembangkan:

- **Kecepatan terkunci di \`DELAY\`.** Menaikkan kesulitan berarti mengubah jeda timer saat skor naik, misalnya lewat \`timer.setDelay()\`. Ini dibahas di topik desain game.
- **Gerakan terlihat patah-patah.** Ular melompat 50 px setiap 200 ms. Kalau ingin halus, gambar ular di posisi interpolasi antara tik sebelumnya dan tik berikutnya, sementara logikanya tetap per sel.
- **Input dan update berbagi thread yang sama** dengan cara yang menimbulkan bug saat dua tombol ditekan dalam satu tik. Ini dibahas di topik input dan state machine.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memindahkan objek dengan jumlah piksel tetap per frame.',
      kenapa: 'Kecepatan game langsung bergantung pada fps. Di monitor 144 Hz game berjalan jauh lebih cepat daripada di laptop 30 fps.',
      benar: 'Kalikan kecepatan dengan delta time, atau pakai langkah tetap.'
    },
    {
      salah: 'Memakai delta time variabel untuk fisika yang menentukan bisa tidaknya level diselesaikan.',
      kenapa: 'Integrasi numerik dengan langkah berbeda memberi hasil berbeda, sehingga tinggi lompatan dan jarak luncur berubah sesuai fps.',
      benar: 'Jalankan fisika dengan langkah tetap lewat akumulator, dan render dengan interpolasi.'
    },
    {
      salah: 'Membiarkan delta time tanpa batas atas.',
      kenapa: 'Saat jendela diseret atau komputer tersendat, dt bisa bernilai beberapa detik. Objek melompat jauh, menembus dinding, atau game terjebak mengejar waktu.',
      benar: 'Batasi dt, misalnya maksimal 0,25 detik, dan batasi jumlah update per frame.'
    },
    {
      salah: 'Mengubah keadaan game di dalam kode menggambar.',
      kenapa: 'Kode menggambar bisa dipanggil lebih sering atau lebih jarang daripada yang diduga, misalnya saat jendela diubah ukurannya. Logika game ikut berjalan tidak menentu.',
      benar: 'Ubah keadaan hanya di update, dan biarkan render hanya membaca keadaan.'
    },
    {
      salah: 'Mengukur waktu dengan jam dinding sistem.',
      kenapa: 'Jam sistem bisa disetel ulang oleh sinkronisasi waktu, sehingga dt bisa negatif atau melonjak.',
      benar: 'Pakai jam monoton seperti time.perf_counter() di Python atau System.nanoTime() di Java.'
    }
  ],

  analogi: `Bayangkan **lomba lari estafet yang direkam dengan kamera**.

Kamera murah merekam 30 gambar per detik, kamera mahal 144 gambar per detik. Pelari tidak berlari lebih cepat hanya karena kameranya lebih mahal. Kalau di setiap gambar pelari dipindah "dua langkah", pelari di kamera mahal akan terlihat jauh lebih cepat. Itulah kesalahan **per frame**.

Cara yang benar: di setiap gambar, tanya **berapa lama waktu berlalu sejak gambar sebelumnya**, lalu pindahkan pelari sejauh itu. Itulah **delta time**.

Untuk fisika, bayangkan **wasit yang mencatat posisi pelari tepat setiap 1/60 detik**, apa pun kameranya. Kamera tinggal mengambil catatan wasit yang paling baru, dan kalau perlu menebak posisi di antara dua catatan. Itulah **langkah tetap dengan interpolasi**.`,

  latihan: [
    'Sebutkan tiga tahap dalam satu iterasi game loop dan apa yang tidak boleh dilakukan di tahap render.',
    'Pada contoh kode, kenapa puncak lompatan di 20 fps lebih rendah daripada di 144 fps?',
    'Jelaskan cara kerja akumulator pada langkah tetap, termasuk kenapa jumlah update di 144 fps bisa 119.',
    'Kenapa javax.swing.Timer cocok untuk game ular, tetapi kurang cocok untuk game platformer?',
    'Apa gunanya membatasi dt dan jumlah update per frame?',
    'Tulis game loop langkah tetap untuk bola yang memantul, lalu buktikan tinggi pantulannya sama di 30 dan 144 fps.'
  ]
});

TOPICS.push({
  id: 'game-input-state',
  judul: 'Input, Antrean Perintah & State Machine',
  kategori: 'game',
  tag: ['input', 'event', 'polling', 'input buffer', 'antrean', 'state machine', 'FSM', 'pola State'],
  ringkas: 'Input pemain datang kapan saja, sedangkan dunia game maju per tik; menjembatani keduanya dengan antrean, dan mengatur layar serta mode game dengan state machine, mencegah banyak bug yang sulit ditiru.',

  fungsi: `**Menerima input pemain dengan andal dan mengatur perpindahan antar-mode game (menu, main, jeda, game over) tanpa keadaan yang mustahil.**

Terpakai di:

- **Kontrol karakter** — arah, lompat, serang, kombo
- **Layar dan mode** — menu utama, permainan, jeda, game over, pengaturan
- **AI musuh** — patroli, mengejar, menyerang, kabur
- **Animasi** — diam, berjalan, melompat, jatuh

Banyak game pemula mengatur semua ini dengan sekumpulan boolean seperti \`running\`, \`paused\`, dan \`started\`. Begitu jumlahnya bertambah, kombinasi yang tidak masuk akal mulai muncul.`,

  feynman: {
    inti: `Bayangkan **pelayan restoran** yang menerima pesanan dari banyak meja, sementara dapur hanya bisa memasak satu pesanan setiap beberapa menit. Kalau pelayan langsung mengganti pesanan yang sedang dimasak setiap ada permintaan baru, pesanan kedua bisa menimpa pesanan pertama sebelum sempat dimasak. Yang benar adalah mencatat pesanan di **antrean**, lalu dapur mengambil satu per satu.

Di game, tombol bisa ditekan kapan saja, tetapi dunia hanya maju per tik. Antrean menjaga agar setiap tekanan tombol diproses berurutan dan diperiksa terhadap **arah yang benar-benar akan dijalankan**.

State machine seperti **papan status di pintu toko**: BUKA, ISTIRAHAT, TUTUP. Toko hanya bisa berada di satu status, dan perpindahannya mengikuti aturan yang jelas. Tidak ada keadaan "buka sekaligus tutup".`,
    istilah: [
      { awam: 'pelayan yang mencatat pesanan', teknis: 'event handler / penangan input' },
      { awam: 'daftar pesanan yang menunggu', teknis: 'input buffer / antrean perintah' },
      { awam: 'papan status di pintu toko', teknis: 'finite state machine (FSM)' },
      { awam: 'aturan pindah status', teknis: 'tabel transisi' },
      { awam: 'memeriksa tombol setiap tik', teknis: 'polling' }
    ],
    uji: [
      'Kenapa menekan dua tombol arah dengan cepat bisa membuat ular berbalik ke tubuhnya sendiri?',
      'Apa beda input berbasis event dan polling?',
      'Kenapa satu variabel status lebih aman daripada beberapa boolean?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat antrean input untuk kontrol arah dan menulis state machine untuk alur layar sebuah game.',
    alat: ['Python 3 atau Java', 'Game kecil yang sudah punya kontrol arah'],
    langkah: [
      { judul: 'Tiru bug-nya dulu',
        isi: `Saat ular bergerak ke kanan, tekan ATAS lalu KIRI secepat mungkin, dalam satu tik. Kalau ular langsung mati menabrak tubuhnya sendiri, game itu punya bug arah yang dibahas di topik ini.` },
      { judul: 'Ganti perubahan langsung dengan antrean',
        isi: `Penangan tombol tidak lagi mengubah arah. Ia hanya menambah arah ke antrean, setelah memeriksanya terhadap **arah terakhir di antrean**, bukan arah saat ini. Batasi panjang antrean, misalnya 2 atau 3.` },
      { judul: 'Ambil satu perintah per tik',
        isi: `Di awal setiap update, ambil satu arah dari depan antrean kalau ada. Dengan begitu, setiap tik hanya memakai satu perubahan arah yang sudah divalidasi.` },
      { judul: 'Daftar semua keadaan layar',
        isi: `Tulis semua keadaan, misalnya MENU, MAIN, JEDA, GAME_OVER, lalu semua kejadian yang memindahkan di antaranya. Gambarkan sebagai diagram kotak dan panah.` },
      { judul: 'Tulis tabel transisinya',
        isi: `Simpan sebagai kamus \`(keadaan, kejadian) -> keadaan_baru\`. Kejadian yang tidak ada di tabel ditolak. Setiap keadaan punya fungsi update dan render sendiri.` }
    ],
    cek: [
      'Dua tombol cepat dalam satu tik tidak lagi membuat ular berbalik',
      'Tidak ada tekanan tombol yang hilang atau diproses dua kali',
      'Ada diagram dan tabel transisi untuk semua layar',
      'Game bisa diulang dari layar game over tanpa menutup aplikasi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari tekanan tombol ke perubahan keadaan',

  konsep: `
**Event dan polling**

| Cara | Kapan input dibaca | Cocok untuk |
|---|---|---|
| Event | saat sistem operasi mengirim kejadian tombol | perintah sekali tekan: pilih menu, ganti arah, lompat |
| Polling | setiap tik, game bertanya "tombol ini sedang ditekan?" | input yang ditahan: berjalan, mengarahkan, menahan tembakan |

Banyak game memakai keduanya: event dicatat ke antrean, lalu diproses di tik berikutnya bersama status tombol yang sedang ditahan.

**Masalah waktu antara input dan update**

Penangan event bisa terpanggil beberapa kali di antara dua tik. Kalau setiap panggilan langsung mengubah keadaan game, panggilan kedua bisa membatalkan pemeriksaan dari panggilan pertama sebelum dunia sempat maju. Ini sumber bug seperti ular yang berbalik ke tubuhnya sendiri.

**Input buffer**

Antrean pendek menampung perintah yang belum diproses. Selain mencegah bug, antrean juga membuat game terasa **responsif**. Tombol yang ditekan sedikit terlalu cepat tetap dijalankan di tik berikutnya, bukan diabaikan. Game aksi memakai teknik yang sama, misalnya menerima tombol lompat beberapa frame sebelum karakter menyentuh tanah.

**Finite state machine**

FSM terdiri dari sekumpulan keadaan, satu keadaan aktif pada satu waktu, dan aturan transisi. Kelebihannya dibanding sekumpulan boolean:

| Boolean | FSM |
|---|---|
| running, paused, started, gameOver: 16 kombinasi, sebagian mustahil | 4 keadaan, satu aktif |
| setiap fungsi memeriksa banyak flag | setiap keadaan punya perilakunya sendiri |
| transisi tersebar di banyak tempat | transisi terkumpul di satu tabel |

**Pola State**

Di bahasa berorientasi objek, setiap keadaan bisa menjadi class sendiri dengan method seperti \`masuk()\`, \`update()\`, \`render()\`, dan \`keluar()\`. Objek game hanya menyimpan referensi ke keadaan aktif. Ini pola State dari buku Design Patterns dan dibahas khusus untuk game di Game Programming Patterns.

**Musuh yang berpikir**

State machine cukup untuk musuh sederhana. Kalau keadaannya sudah belasan, panah di antaranya menjadi kusut. Dua alat yang biasa dipakai sesudahnya:

**Pohon perilaku** (*behavior tree*) disusun dari dua simpul utama:

- **Pilih** (*selector*): coba anaknya satu per satu sampai ada yang berhasil. Contoh: serang, kalau tidak bisa kejar, kalau tidak bisa patroli
- **Urut** (*sequence*): kerjakan semuanya berurutan, dan berhenti kalau ada yang gagal. Contoh: lihat pemain, lalu bidik, lalu tembak

**Mencari jalan**: di peta kotak, pakai \`A*\`. Di dunia 3D, daerah yang bisa dilalui disimpan sebagai **navmesh**, yaitu kumpulan poligon, lalu \`A*\` mencari jalan dari poligon ke poligon.

Musuh yang terlalu pintar tidak menyenangkan. Beri jeda bereaksi dan sedikit kesalahan bidik.
`,

  logicSyntax: [
    {
      bahasa: 'java',
      kode: String.raw`// POLA ASLI: tombol langsung mengubah arah,
// diperiksa terhadap arah SAAT INI
case KeyEvent.VK_LEFT:
    if (direction != 'R') direction = 'L';
    break;
// bergerak ke kanan, tekan ATAS lalu KIRI dalam satu tik:
//   ATAS : 'R' != 'D' -> direction = 'U'
//   KIRI : 'U' != 'R' -> direction = 'L'   <- berbalik!

// PERBAIKAN: tombol masuk antrean, diperiksa terhadap
// arah TERAKHIR yang akan dijalankan
Deque<Character> antre = new ArrayDeque<>();
void tekan(char arah) {
    char acuan = antre.isEmpty() ? direction : antre.peekLast();
    if (arah != acuan && arah != lawan(acuan) && antre.size() < 3)
        antre.addLast(arah);
}
void tik() {
    if (!antre.isEmpty()) direction = antre.pollFirst();
    move(); checkApple(); checkCollisions();
}
`,
      penjelasan: `
Masalahnya bukan pada aturan "tidak boleh berbalik", tetapi pada **acuannya**. Pola asli membandingkan tombol baru dengan \`direction\`, padahal \`direction\` sudah diubah oleh tombol sebelumnya yang belum sempat dijalankan.

Contoh kode Python di bawah meniru kedua versi. Versi asli mati di tik pertama, karena kepalanya masuk ke ruas kedua. Versi antrean menjalankan ATAS di tik pertama dan KIRI di tik kedua, sehingga ular berbelok dengan benar.

Bagian kedua contoh kode menjalankan state machine dengan tabel transisi. Kejadian "tabrak" saat JEDA ditolak, karena tidak ada di tabel. Dari GAME_OVER, pemain bisa mengulang atau kembali ke menu. Kedua jalur ini belum ada di game ular PBO.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Input dan state machine untuk game ular
# (aturan arah disalin dari pola kode asli,
#  lalu dibandingkan dengan versi antrean)
# ============================================
from collections import deque

BALIK = {"U": "D", "D": "U", "L": "R", "R": "L"}
GERAK = {"U": (0, -1), "D": (0, 1), "L": (-1, 0), "R": (1, 0)}


class UlarAsli:
    # tombol langsung mengubah arah; dibandingkan dengan arah SAAT INI
    def __init__(self):
        self.badan = [(5, 5), (4, 5), (3, 5), (2, 5)]
        self.arah = "R"

    def tekan(self, t):
        if self.arah != BALIK[t]:
            self.arah = t

    def tik(self):
        dx, dy = GERAK[self.arah]
        kepala = (self.badan[0][0] + dx, self.badan[0][1] + dy)
        self.badan = [kepala] + self.badan[:-1]
        return kepala not in self.badan[1:]          # True = masih hidup


class UlarAntrean(UlarAsli):
    # tombol masuk antrean; dibandingkan dengan arah TERAKHIR di antrean
    def __init__(self):
        super().__init__()
        self.antre = deque()

    def tekan(self, t):
        acuan = self.antre[-1] if self.antre else self.arah
        if t != acuan and t != BALIK[acuan] and len(self.antre) < 3:
            self.antre.append(t)

    def tik(self):
        if self.antre:
            self.arah = self.antre.popleft()
        return super().tik()


print("--- 1. ATAS lalu KIRI ditekan dalam satu tik (bergerak ke kanan) ---")
for kelas in (UlarAsli, UlarAntrean):
    u = kelas()
    u.tekan("U")
    u.tekan("L")
    hidup1 = u.tik()
    hidup2 = u.tik() if hidup1 else False
    print(f"{kelas.__name__:<12} tik 1: hidup={hidup1}, tik 2: hidup={hidup2}, kepala {u.badan[0]}")
print()

# --------------------------------------------
# 2. State machine: transisi yang sah ditulis
#    eksplisit, sisanya ditolak
# --------------------------------------------
TRANSISI = {
    ("MENU", "mulai"): "MAIN",
    ("MAIN", "jeda"): "JEDA",
    ("JEDA", "lanjut"): "MAIN",
    ("MAIN", "tabrak"): "GAME_OVER",
    ("GAME_OVER", "ulang"): "MAIN",
    ("GAME_OVER", "menu"): "MENU",
}

keadaan = "MENU"
print("--- 2. state machine ---")
for kejadian in ["mulai", "jeda", "tabrak", "lanjut", "tabrak", "ulang", "tabrak", "menu"]:
    berikut = TRANSISI.get((keadaan, kejadian))
    if berikut:
        print(f"{keadaan:<10} --{kejadian:>6}--> {berikut}")
        keadaan = berikut
    else:
        print(f"{keadaan:<10} --{kejadian:>6}--> (ditolak, tetap {keadaan})")`
  },

  output: `--- 1. ATAS lalu KIRI ditekan dalam satu tik (bergerak ke kanan) ---
UlarAsli     tik 1: hidup=False, tik 2: hidup=False, kepala (4, 5)
UlarAntrean  tik 1: hidup=True, tik 2: hidup=True, kepala (4, 4)

--- 2. state machine ---
MENU       -- mulai--> MAIN
MAIN       --  jeda--> JEDA
JEDA       --tabrak--> (ditolak, tetap JEDA)
JEDA       --lanjut--> MAIN
MAIN       --tabrak--> GAME_OVER
GAME_OVER  -- ulang--> MAIN
MAIN       --tabrak--> GAME_OVER
GAME_OVER  --  menu--> MENU`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Bug arah ini **terbukti di kode asli**. Untuk catatan ini, \`GamePanel\` dikompilasi dan dijalankan tanpa layar. Setelah 8 tik bergerak ke kanan, kepala ada di (400, 0). Lalu \`KeyEvent\` ATAS dan KIRI dikirim ke penangan tombolnya sebelum tik berikutnya. Hasilnya \`direction\` langsung menjadi \`'L'\`, dan satu tik kemudian kepala ada di (350, 0), tepat di ruas kedua, dengan \`running = false\`. Pemain yang menekan dua arah dengan cepat untuk berbelok tajam akan kalah tanpa tahu sebabnya.

Bagian alur layarnya juga bisa dirapikan dengan state machine. Saat ini keadaan game tersebar di beberapa tempat: \`CardLayout\` memilih antara "Menu" dan "Game", sementara \`GamePanel\` memakai dua boolean, \`running\` dan \`hasStarted\`. Setelah game over, \`running\` menjadi \`false\` dan \`hasStarted\` tetap \`true\`, sehingga \`startGameIfNeeded()\` tidak akan memulai ulang. Tidak ada tombol untuk mengulang atau kembali ke menu, jadi satu-satunya jalan keluar adalah menutup jendela.

Dengan satu variabel keadaan (MENU, MAIN, JEDA, GAME_OVER) dan tabel transisi seperti di contoh kode, mengulang permainan cukup menjadi satu transisi GAME_OVER → MAIN yang mengatur ulang ular, skor, dan apel.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengubah keadaan game langsung di penangan tombol.',
      kenapa: 'Penangan bisa terpanggil beberapa kali di antara dua tik, sehingga pemeriksaan aturan memakai keadaan yang sudah diubah tetapi belum dijalankan.',
      benar: 'Catat input ke antrean atau status tombol, lalu proses di awal update.'
    },
    {
      salah: 'Membuang tombol yang ditekan terlalu cepat.',
      kenapa: 'Pemain merasa game tidak merespons, terutama di saat genting ketika tombol ditekan berurutan dengan cepat.',
      benar: 'Simpan beberapa perintah terakhir di antrean pendek supaya tetap dijalankan di tik berikutnya.'
    },
    {
      salah: 'Mengatur mode game dengan banyak boolean.',
      kenapa: 'Jumlah kombinasi tumbuh eksponensial, dan sebagian kombinasi mustahil, misalnya paused tetapi gameOver, tetap bisa terjadi karena bug.',
      benar: 'Pakai satu variabel keadaan atau pola State dengan tabel transisi yang eksplisit.'
    },
    {
      salah: 'Lupa menyediakan jalan keluar dari layar game over.',
      kenapa: 'Pemain harus menutup dan membuka ulang aplikasi untuk bermain lagi, sehingga pengalaman bermain terputus.',
      benar: 'Rancang transisi dari GAME_OVER ke MAIN dan ke MENU, termasuk mengatur ulang semua keadaan permainan.'
    },
    {
      salah: 'Mengandalkan fokus keyboard tanpa memeriksanya.',
      kenapa: 'Di Swing, KeyListener hanya menerima event kalau komponennya sedang fokus. Setelah berpindah panel, tombol bisa tidak berfungsi.',
      benar: 'Minta fokus saat masuk ke layar permainan, atau pakai Key Bindings yang tidak bergantung pada fokus komponen.'
    }
  ],

  analogi: `Bayangkan **lampu lalu lintas**.

Lampu itu hanya bisa berada di satu keadaan: merah, kuning, atau hijau. Perpindahannya mengikuti aturan tetap: hijau ke kuning, kuning ke merah, merah ke hijau. Tidak pernah ada lampu yang merah dan hijau sekaligus, dan tidak ada lompatan dari hijau langsung ke merah. Itulah **state machine**.

Sekarang bayangkan **petugas yang menerima perintah lewat radio** untuk mengubah arah lalu lintas, sementara lampu hanya berganti setiap 30 detik. Kalau ia langsung menulis setiap perintah di papan dan menghapus perintah sebelumnya, perintah kedua bisa membatalkan perintah pertama yang belum sempat dijalankan. Ia seharusnya menulis perintah di **daftar antrean**, memeriksa setiap perintah baru terhadap **perintah terakhir di daftar**, lalu menjalankan satu perintah setiap kali lampu berganti. Itulah **input buffer**.`,

  latihan: [
    'Bedakan input berbasis event dan polling, dan beri satu contoh kontrol yang cocok untuk masing-masing.',
    'Jelaskan langkah demi langkah kenapa ATAS lalu KIRI dalam satu tik membuat ular di game PBO berbalik.',
    'Pada perbaikan antrean, kenapa tombol baru dibandingkan dengan arah terakhir di antrean, bukan dengan direction?',
    'Gambar diagram state machine untuk game dengan layar MENU, MAIN, JEDA, GAME_OVER, dan PENGATURAN.',
    'Ubah dua boolean running dan hasStarted di GamePanel menjadi satu enum keadaan, lalu tambahkan transisi untuk mengulang permainan.',
    'Kenapa Key Bindings di Swing lebih andal daripada KeyListener untuk game?'
  ]
});

TOPICS.push({
  id: 'game-tabrakan',
  judul: 'Deteksi Tabrakan',
  kategori: 'game',
  tag: ['collision detection', 'AABB', 'lingkaran', 'grid', 'off-by-one', 'tunneling', 'swept', 'broad phase', 'spatial hash'],
  ringkas: 'Deteksi tabrakan menjawab pertanyaan "apakah dua benda bersentuhan?" dengan cepat dan tepat; kesalahan satu piksel atau satu indeks di sini langsung terasa sebagai game yang curang.',

  fungsi: `**Menentukan kapan benda di game saling bersentuhan, dengan cara yang benar di tepi, tidak tertembus benda cepat, dan tetap cepat walaupun jumlah benda banyak.**

Terpakai di:

- **Game grid** — ular, puzzle, roguelike: cukup membandingkan sel
- **Game 2D** — platformer dan shooter: kotak dan lingkaran
- **Peluru dan benda cepat** — butuh uji tersapu agar tidak menembus dinding
- **Ribuan objek** — partikel dan kerumunan musuh: butuh fase lebar seperti grid spasial

Pemain jarang memaafkan tabrakan yang salah. Mati padahal tidak menyentuh apa pun, atau peluru yang menembus tembok, langsung terasa sebagai game yang curang.`,

  feynman: {
    inti: `Deteksi tabrakan seperti **wasit yang memeriksa apakah dua pemain bersenggolan**. Untuk benda berbentuk kotak, wasit cukup bertanya: apakah kedua kotak saling menumpuk di sumbu x **dan** di sumbu y? Untuk lingkaran: apakah jarak kedua pusatnya lebih kecil daripada jumlah jari-jarinya?

Masalah muncul pada **benda yang sangat cepat**. Kalau wasit hanya melihat foto setiap 1/60 detik, peluru yang satu foto sebelumnya ada di depan tembok dan satu foto kemudian sudah di belakangnya tidak pernah terlihat menyentuh tembok. Wasit yang baik melihat **seluruh lintasan** di antara dua foto.

Kalau pemainnya seribu orang, memeriksa setiap pasangan butuh hampir setengah juta pemeriksaan. Lapangan lalu dibagi menjadi **kotak-kotak kecil**, dan wasit hanya memeriksa pemain yang berada di kotak yang sama atau bersebelahan.`,
    istilah: [
      { awam: 'kotak pembungkus yang lurus', teknis: 'AABB (axis-aligned bounding box)' },
      { awam: 'menembus karena hanya dilihat per foto', teknis: 'tunneling' },
      { awam: 'melihat seluruh lintasan', teknis: 'uji tersapu (swept / continuous collision)' },
      { awam: 'menyaring dulu siapa yang berdekatan', teknis: 'fase lebar (broad phase)' },
      { awam: 'salah satu angka di batas', teknis: 'kesalahan off-by-one' }
    ],
    uji: [
      'Kenapa x > LEBAR dan x >= LEBAR memberi hasil berbeda untuk sel di tepi kanan?',
      'Kenapa peluru 1.260 px/detik bisa menembus dinding 10 px, sedangkan peluru 900 px/detik tidak?',
      'Bagaimana grid spasial mengurangi jumlah pasangan yang harus diperiksa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis uji tabrakan kotak, lingkaran, dan grid dengan batas yang benar, serta mencegah tunneling pada benda cepat.',
    alat: ['Python 3 atau Java', 'Game kecil dengan dinding dan musuh'],
    langkah: [
      { judul: 'Tulis uji kotak dan lingkaran',
        isi: `AABB: tumpang tindih di x **dan** di y. Lingkaran: bandingkan kuadrat jarak dengan kuadrat jumlah jari-jari, supaya tidak perlu akar.` },
      { judul: 'Uji di tepinya',
        isi: `Buat kasus uji untuk benda yang tepat bersentuhan, tepat di sel terakhir, dan tepat satu sel di luar. Tentukan aturannya (bersentuhan dihitung tabrakan atau tidak), lalu pastikan kodenya konsisten.` },
      { judul: 'Hitung batas dari jumlah sel',
        isi: `Untuk grid, simpan posisi sebagai indeks sel, bukan piksel. Kepala keluar papan kalau \`kolom < 0\` atau \`kolom >= JUMLAH_KOLOM\`.` },
      { judul: 'Cegah tunneling',
        isi: `Untuk benda yang bisa bergerak lebih jauh dari tebal penghalang dalam satu frame, uji seluruh ruas lintasan dari posisi lama ke posisi baru, atau pecah gerakannya menjadi beberapa langkah kecil.` },
      { judul: 'Tambahkan fase lebar',
        isi: `Masukkan setiap objek ke ember grid berdasarkan posisinya, lalu uji hanya pasangan di ember yang sama dan ember tetangga. Ukur jumlah pasangan sebelum dan sesudahnya.` }
    ],
    cek: [
      'Ada kasus uji untuk tepi dan sudut',
      'Batas grid memakai >= jumlah sel, bukan > lebar layar',
      'Benda cepat tidak menembus penghalang tipis',
      'Jumlah pasangan yang diuji turun drastis dengan fase lebar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — bentuk, kecepatan, dan jumlah',

  konsep: `
**Bentuk tabrakan**

| Bentuk | Uji | Biaya | Cocok untuk |
|---|---|---|---|
| Sel grid | posisi sel sama | paling murah | ular, puzzle, roguelike |
| AABB | tumpang tindih di x dan di y | sangat murah | platformer, UI, kotak pembungkus kasar |
| Lingkaran | jarak² < (r1 + r2)² | murah | bola, peluru, karakter top-down |
| Poligon cembung | Separating Axis Theorem | sedang | benda yang berputar |
| Piksel | bandingkan topeng gambar | mahal | efek khusus, jarang dipakai |

Game sering memakai bentuk yang **lebih sederhana daripada gambarnya**, misalnya kotak yang sedikit lebih kecil dari sprite karakter. Pemain lebih memaafkan tabrakan yang sedikit longgar daripada mati karena ujung rambut karakter menyentuh duri.

**Batas dan kesalahan off-by-one**

Papan selebar W piksel dengan sel S piksel punya W / S kolom, bernomor 0 sampai W/S − 1. Sel terakhir dimulai di x = W − S. Memeriksa x > W membiarkan x = W lolos, padahal itu sudah satu sel di luar layar. Cara paling aman adalah bekerja dengan indeks sel dan memeriksa kolom >= jumlah kolom.

**Kapan tabrakan diperiksa**

Urutan dalam satu tik penting. Kalau ekor ular bergerak dalam tik yang sama, sel yang baru ditinggalkan ekor seharusnya **kosong** saat kepala diperiksa. Kode yang membandingkan kepala dengan posisi lama ekor akan menghukum pemain yang mengejar ekornya sendiri, padahal itu gerakan yang sah di hampir semua versi game ular.

**Tunneling dan uji tersapu**

Uji diskret hanya melihat posisi akhir setiap frame. Benda yang bergerak lebih jauh daripada tebal penghalang ditambah ukurannya sendiri bisa melompati penghalang itu. Solusinya:

- **Uji tersapu**: periksa seluruh ruas atau kotak yang dilalui selama frame
- **Sub-langkah**: pecah gerakan menjadi beberapa langkah kecil
- **Raycast**: untuk peluru, tembakkan sinar dari posisi lama ke posisi baru

**Fase lebar dan fase sempit**

Menguji semua pasangan dari n benda butuh n(n − 1)/2 uji. Untuk 2.000 benda, itu hampir 2 juta uji per frame. **Fase lebar** menyaring pasangan yang mungkin bersentuhan dengan struktur seperti grid spasial, quadtree, atau sweep and prune. **Fase sempit** lalu menjalankan uji bentuk yang tepat hanya untuk pasangan yang lolos saringan.
`,

  logicSyntax: [
    {
      bahasa: 'java',
      kode: String.raw`// ASLI (GamePanel.checkCollisions)
for (int i = bodyParts; i > 0; i--)          // i = bodyParts ikut diperiksa
    if (x[0] == x[i] && y[0] == y[i]) running = false;
if (x[0] > SCREEN_WIDTH)  running = false;   // x = 1300 masih lolos
if (y[0] > SCREEN_HEIGHT) running = false;   // y = 750 masih lolos

// PERBAIKAN
for (int i = 1; i < bodyParts; i++)           // hanya ruas yang benar-benar ada
    if (x[0] == x[i] && y[0] == y[i]) running = false;
if (x[0] < 0 || x[0] >= SCREEN_WIDTH)  running = false;
if (y[0] < 0 || y[0] >= SCREEN_HEIGHT) running = false;
`,
      penjelasan: `
Kedua perbaikan ini sama-sama soal **batas**.

Di papan 1300 piksel dengan sel 50 piksel, sel terakhir dimulai di x = 1250. Posisi x = 1300 sudah di luar layar, tetapi \`x[0] > SCREEN_WIDTH\` bernilai salah untuk 1300, sehingga ular masih hidup satu tik tanpa terlihat. Dengan \`>=\`, game over terjadi tepat saat kepala keluar papan.

Untuk badan, ruas ular yang sah adalah indeks 0 sampai \`bodyParts - 1\`. Indeks \`bodyParts\` berisi sisa data: setelah \`move()\`, isinya posisi lama ekor, dan setelah ular makan, isinya bisa (0, 0) yang belum pernah ditulis. Memulai perulangan dari \`bodyParts\` membuat kepala bisa "menabrak" ruas yang sebenarnya tidak ada.

Contoh kode Python di bawah tidak memakai game ular. Ia memperlihatkan tiga masalah umum lain: uji kotak dan lingkaran, peluru yang menembus dinding, dan fase lebar.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Deteksi tabrakan: kotak, lingkaran, peluru
# yang menembus dinding, dan fase lebar
# (angka REKAAN untuk latihan)
# ============================================
import random


def aabb(a, b):
    # a, b = (x, y, lebar, tinggi)
    return a[0] < b[0] + b[2] and b[0] < a[0] + a[2] and a[1] < b[1] + b[3] and b[1] < a[1] + a[3]


def lingkaran(a, b):
    # a, b = (x pusat, y pusat, jari-jari); bandingkan kuadrat, tanpa akar
    dx, dy = a[0] - b[0], a[1] - b[1]
    return dx * dx + dy * dy < (a[2] + b[2]) ** 2


print("--- 1. uji dasar ---")
print("kotak bertumpuk      :", aabb((0, 0, 50, 50), (40, 10, 50, 50)))
print("kotak bersentuhan    :", aabb((0, 0, 50, 50), (50, 0, 50, 50)), "(tepi berimpit tidak dihitung)")
print("lingkaran dekat      :", lingkaran((0, 0, 20), (30, 0, 15)))
print("lingkaran jauh       :", lingkaran((0, 0, 20), (40, 0, 15)))
print()

# --------------------------------------------
# 2. Tunneling: peluru cepat melewati dinding
#    tipis karena hanya diperiksa per frame
# --------------------------------------------
DINDING = (300, 0, 10, 600)
PELURU = 4
print("--- 2. peluru 4 px, 60 fps, menuju dinding setebal 10 px di x = 300 ---")


def per_frame(langkah):
    x = 0.0
    while x < 600:
        x += langkah
        if aabb((x, 295, PELURU, PELURU), DINDING):
            return "kena"
    return "TEMBUS"


def tersapu(langkah):
    # periksa seluruh ruas yang dilewati selama satu frame, bukan titik akhirnya saja
    x = 0.0
    while x < 600:
        awal, akhir = x, x + langkah + PELURU
        if awal < DINDING[0] + DINDING[2] and akhir > DINDING[0]:
            return "kena"
        x += langkah
    return "TEMBUS"


for kecepatan in (300, 900, 1260, 2100):
    langkah = kecepatan / 60
    print(f"{kecepatan:>5} px/detik ({langkah:4.0f} px/frame): per frame {per_frame(langkah):<6} tersapu {tersapu(langkah)}")
print()

# --------------------------------------------
# 3. Fase lebar: berapa pasangan yang diuji?
# --------------------------------------------
random.seed(7)
SEL = 64
for n in (100, 500, 2000):
    obj = [(random.uniform(0, 1920), random.uniform(0, 1080)) for _ in range(n)]
    semua = n * (n - 1) // 2
    ember = {}
    for i, (x, y) in enumerate(obj):
        ember.setdefault((int(x // SEL), int(y // SEL)), []).append(i)
    pasangan = 0
    for (cx, cy), isi in ember.items():
        tetangga = []
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                tetangga += ember.get((cx + dx, cy + dy), [])
        pasangan += sum(1 for i in isi for j in tetangga if i < j)
    print(f"{n:>5} objek: semua pasangan {semua:>9,}  dengan grid {pasangan:>7,}  ({pasangan / semua:.1%})".replace(",", "."))`
  },

  output: `--- 1. uji dasar ---
kotak bertumpuk      : True
kotak bersentuhan    : False (tepi berimpit tidak dihitung)
lingkaran dekat      : True
lingkaran jauh       : False

--- 2. peluru 4 px, 60 fps, menuju dinding setebal 10 px di x = 300 ---
  300 px/detik (   5 px/frame): per frame kena   tersapu kena
  900 px/detik (  15 px/frame): per frame kena   tersapu kena
 1260 px/detik (  21 px/frame): per frame TEMBUS tersapu kena
 2100 px/detik (  35 px/frame): per frame TEMBUS tersapu kena

  100 objek: semua pasangan     4.950  dengan grid      76  (1.5%)
  500 objek: semua pasangan   124.750  dengan grid   2.038  (1.6%)
 2000 objek: semua pasangan 1.999.000  dengan grid  33.553  (1.7%)`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Tiga perilaku tabrakan di \`GamePanel\` diuji langsung dengan menjalankan method aslinya tanpa layar:

1. **Batas kanan satu sel terlambat.** Ular yang terus bergerak ke kanan masih hidup di x = 1300, padahal sel terakhir yang terlihat ada di x = 1250. Game over baru terjadi di langkah ke-27, saat x = 1350. Selama satu tik, ular berada di luar layar dan pemain tidak melihat apa-apa. Hal yang sama berlaku di tepi bawah (y = 750).
2. **Mengejar ekor dianggap tabrakan.** Ular 4 ruas yang berputar di kotak 2×2, dengan kepala masuk ke sel yang baru ditinggalkan ekornya, langsung kalah (\`running = false\`). Penyebabnya, indeks 4 masih menyimpan posisi lama ekor, yaitu (0, 0), dan ikut diperiksa.
3. **Makan apel di pojok kiri atas berarti kalah.** Saat ular makan, \`bodyParts\` naik lebih dulu, lalu \`checkCollisions()\` memeriksa indeks baru yang belum pernah ditulis, sehingga isinya masih (0, 0). Uji dengan apel di (0, 0): skor naik menjadi 1, ruas menjadi 7, dan \`running = false\`. Karena apel muncul di salah satu dari 390 sel, ini terjadi kira-kira sekali dari setiap 390 apel, dan pemain akan menganggapnya bug yang tidak bisa dijelaskan.

Ketiganya diperbaiki dengan perubahan kecil di potongan Java di atas: memeriksa batas dengan \`>=\`, dan memeriksa badan hanya dari indeks 1 sampai \`bodyParts - 1\`.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memeriksa batas dengan > lebar alih-alih >= lebar.',
      kenapa: 'Koordinat yang sama dengan lebar sudah berada satu sel di luar papan, sehingga benda masih hidup satu tik di luar layar.',
      benar: 'Kerjakan dengan indeks sel dan periksa kolom < 0 atau kolom >= jumlah kolom.'
    },
    {
      salah: 'Memeriksa tabrakan dengan data yang bukan bagian dari benda.',
      kenapa: 'Array berukuran tetap sering menyimpan sisa data di luar panjang yang dipakai. Data itu terbaca sebagai ruas yang tidak terlihat.',
      benar: 'Batasi perulangan pada elemen yang benar-benar aktif, atau pakai struktur yang panjangnya mengikuti isi, seperti ArrayDeque.'
    },
    {
      salah: 'Hanya memeriksa posisi akhir benda cepat setiap frame.',
      kenapa: 'Benda yang bergerak lebih jauh daripada tebal penghalang bisa melompatinya tanpa pernah tumpang tindih.',
      benar: 'Pakai uji tersapu, raycast, atau sub-langkah untuk benda cepat.'
    },
    {
      salah: 'Menguji tabrakan semua pasangan benda setiap frame.',
      kenapa: 'Jumlah pasangan tumbuh kuadrat, sehingga game melambat drastis begitu jumlah benda bertambah.',
      benar: 'Saring dulu dengan fase lebar seperti grid spasial atau quadtree.'
    },
    {
      salah: 'Membuat kotak tabrakan sama persis dengan gambar sprite.',
      kenapa: 'Bagian transparan atau ujung gambar ikut terhitung, sehingga pemain merasa kena padahal tidak menyentuh apa pun.',
      benar: 'Buat kotak tabrakan sedikit lebih kecil daripada gambar untuk pemain, dan sedikit lebih besar untuk benda yang menguntungkan seperti koin.'
    }
  ],

  analogi: `Bayangkan **petugas parkir yang memeriksa mobil menyenggol pembatas**.

Untuk mobil yang parkir pelan-pelan, petugas cukup melihat apakah **badan mobil menumpuk dengan garis pembatas**. Itulah **AABB**.

Untuk **mobil yang melaju kencang** melewati palang tipis, petugas yang hanya memotret setiap detik bisa mendapat foto mobil sebelum palang dan sesudah palang, tanpa satu pun foto saat menabrak. Ia perlu melihat **seluruh jalur** mobil di antara dua foto. Itulah **uji tersapu**.

Kalau lahan parkirnya punya seribu mobil, petugas tidak memeriksa setiap pasangan mobil. Ia membagi lahan menjadi **blok-blok** dan hanya memeriksa mobil di blok yang sama atau bersebelahan. Itulah **fase lebar**.

Dan kalau papan petunjuk menyebut lahan punya 26 petak bernomor **0 sampai 25**, petugas yang menganggap petak ke-26 masih di dalam lahan sedang membuat **kesalahan off-by-one**.`,

  latihan: [
    'Tulis fungsi AABB dan uji dengan kasus bertumpuk, bersentuhan tepi, dan berjauhan.',
    'Hitung kecepatan minimum peluru 4 px agar bisa menembus dinding 10 px di 60 fps.',
    'Jelaskan dengan urutan move(), checkApple(), checkCollisions() kenapa makan apel di (0, 0) membuat ular PBO kalah.',
    'Kenapa mengejar ekor seharusnya diperbolehkan, dan baris mana yang membuatnya dianggap tabrakan?',
    'Pada contoh kode, kenapa persentase pasangan yang diuji dengan grid hampir tetap walaupun jumlah benda naik 20 kali?',
    'Perbaiki checkCollisions() di game ular PBO, lalu buat tiga kasus uji untuk tepi kanan, mengejar ekor, dan apel di pojok.'
  ]
});

TOPICS.push({
  id: 'game-acak',
  judul: 'Keacakan, Spawn & Konten Prosedural',
  kategori: 'game',
  tag: ['spawn', 'rejection sampling', 'shuffle bag', 'benih', 'tabel loot', 'pembangkitan prosedural', 'keacakan semu'],
  ringkas: 'Keacakan membuat game terasa hidup, tetapi acak murni sering terasa tidak adil; cara memunculkan benda, membagi peluang, dan memakai benih menentukan apakah keacakan itu menyenangkan dan bisa diuji.',

  fungsi: `**Memunculkan benda di tempat yang sah, mengatur peluang agar terasa adil, dan membangkitkan konten yang bisa diulang dengan benih yang sama.**

Terpakai di:

- **Spawn** — apel, musuh, item, dan power-up
- **Tabel hadiah** — peluang item langka di game RPG dan gacha
- **Urutan potongan** — balok di game puzzle, kartu di game kartu
- **Level prosedural** — peta roguelike, dunia sandbox, labirin

Keacakan juga berpengaruh pada pengujian. Bug yang hanya muncul "kadang-kadang" baru bisa diperbaiki kalau keacakannya bisa diulang.`,

  feynman: {
    inti: `Memunculkan apel secara acak seperti **melempar koin ke papan catur sambil menutup mata**. Kadang koinnya jatuh di petak yang sudah ada bidaknya. Ada dua cara memperbaikinya. Pertama, **lempar ulang** sampai jatuh di petak kosong. Ini cepat kalau papan masih sepi, tetapi makin lama kalau papan hampir penuh. Kedua, **tulis dulu daftar petak kosong**, lalu ambil satu nomor dari daftar itu. Satu kali pilih, selalu berhasil.

Acak murni juga bisa terasa curang. Dadu bisa keluar angka 1 lima kali berturut-turut. Banyak game memakai **kantong acak**: semua pilihan dimasukkan ke kantong, dikocok, lalu diambil satu per satu sampai habis. Setiap pilihan pasti muncul sekali dalam setiap putaran.

Dan **benih** seperti nomor resep. Dengan nomor yang sama, "keacakan" yang dihasilkan selalu sama, sehingga level yang sama bisa dibuat ulang, dan bug bisa ditiru.`,
    istilah: [
      { awam: 'lempar ulang sampai kena petak kosong', teknis: 'rejection sampling' },
      { awam: 'pilih dari daftar petak kosong', teknis: 'sampling dari himpunan sah' },
      { awam: 'kantong berisi semua pilihan yang dikocok', teknis: 'shuffle bag' },
      { awam: 'nomor resep keacakan', teknis: 'benih (seed) PRNG' },
      { awam: 'daftar hadiah beserta peluangnya', teknis: 'tabel loot berbobot' }
    ],
    uji: [
      'Kenapa melempar ulang makin lambat saat ular hampir memenuhi papan?',
      'Kenapa kantong acak terasa lebih adil walaupun peluang rata-ratanya sama dengan acak murni?',
      'Untuk apa benih dicatat ketika game mengalami bug?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memunculkan benda hanya di tempat yang sah, membandingkan acak murni dengan kantong acak, dan membangkitkan level yang bisa diulang dengan benih.',
    alat: ['Python 3 atau Java', 'Game grid sederhana'],
    langkah: [
      { judul: 'Ukur seberapa sering spawn tidak sah',
        isi: `Jalankan fungsi spawn ribuan kali dengan papan berisi benda, lalu hitung berapa kali hasilnya menimpa benda yang sudah ada.` },
      { judul: 'Pilih dari himpunan sah',
        isi: `Bangun daftar sel kosong, lalu pilih satu secara acak. Kalau daftarnya kosong, tangani secara eksplisit, misalnya pemain menang.` },
      { judul: 'Bandingkan acak murni dan kantong acak',
        isi: `Bangkitkan 1.000 item dengan kedua cara. Hitung jeda terpanjang sebelum item tertentu muncul. Jeda panjang itulah yang dirasakan pemain sebagai "nasib buruk".` },
      { judul: 'Pakai benih',
        isi: `Buat objek pembangkit sendiri, misalnya \`random.Random(benih)\` atau \`new Random(benih)\`, untuk setiap sistem yang butuh keacakan. Tampilkan atau catat benihnya.` },
      { judul: 'Pisahkan aliran acak',
        isi: `Gunakan pembangkit terpisah untuk level, hadiah, dan efek visual, supaya menambah partikel tidak mengubah susunan level yang dibangkitkan dari benih yang sama.` }
    ],
    cek: [
      'Spawn tidak pernah menimpa benda yang sudah ada',
      'Papan penuh ditangani tanpa perulangan tanpa akhir',
      'Ada perbandingan jeda terpanjang antara acak murni dan kantong acak',
      'Level yang sama terbentuk lagi dari benih yang sama'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tempat yang sah, peluang yang adil, hasil yang bisa diulang',

  konsep: `
**Tiga cara spawn**

| Cara | Langkah | Kelebihan | Masalah |
|---|---|---|---|
| Acak murni | pilih sembarang sel | paling sederhana | bisa menimpa benda yang ada |
| Tolak-ulang (rejection) | ulangi sampai dapat sel kosong | sederhana, sebaran tetap seragam | makin lambat saat papan penuh; tidak berhenti kalau tidak ada sel kosong |
| Dari himpunan sah | buat daftar sel kosong, pilih satu | selalu sekali pilih | perlu membangun atau memelihara daftar |

Untuk tolak-ulang, kalau bagian papan yang terisi f, rata-rata jumlah percobaan adalah 1/(1 − f). Saat papan terisi 97%, rata-rata sudah sekitar 39 percobaan.

**Keacakan yang terasa adil**

Manusia buruk menilai keacakan. Rangkaian sial yang wajar secara statistik terasa seperti kecurangan. Beberapa teknik yang dipakai game:

- **Kantong acak**: semua pilihan dikocok lalu diambil satu per satu sampai habis. Dipakai antara lain untuk urutan balok di banyak game puzzle jatuh.
- **Peluang yang naik setelah gagal**: peluang item langka naik sedikit demi sedikit setiap kali tidak didapat, lalu kembali normal setelah didapat.
- **Jaminan minimum**: hadiah langka dijamin keluar setelah sejumlah percobaan.

**Tabel berbobot**

Setiap pilihan diberi bobot. Ambil bilangan acak antara 0 dan total bobot, lalu cari pilihan yang rentangnya memuat bilangan itu. Peluang setiap pilihan = bobotnya ÷ total bobot. Kalau peluang ditampilkan ke pemain, angkanya harus sesuai dengan tabel yang dipakai.

**Benih dan determinisme**

PRNG yang diberi benih sama selalu menghasilkan urutan yang sama. Ini dimanfaatkan untuk:

- Level prosedural yang bisa dibagikan cukup dengan memberi tahu benihnya
- Rekaman ulang (replay), cukup dengan menyimpan benih dan input pemain
- Menelusuri bug, karena urutan kejadian bisa diulang persis

Untuk game, PRNG biasa sudah cukup. CSPRNG baru diperlukan kalau keacakan menyangkut uang atau hadiah bernilai nyata.

**Pembangkitan prosedural**

Contoh teknik yang umum: *random walk* untuk gua, pembagian ruang biner (BSP) untuk ruangan dan lorong, *cellular automata* untuk merapikan gua, dan *noise* (misalnya Perlin atau simplex) untuk tinggi rendah medan. Semuanya mengikuti pola yang sama: aturan sederhana ditambah keacakan berbenih, lalu diperiksa apakah hasilnya bisa dimainkan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TOLAK-ULANG: rata-rata 1 / (1 - terisi) percobaan
def spawn_tolak(badan):
    while True:                         # tidak berhenti kalau papan penuh!
        sel = (acak(KOLOM), acak(BARIS))
        if sel not in badan:
            return sel

# DARI HIMPUNAN SAH: selalu sekali pilih
def spawn_kosong(badan):
    kosong = [s for s in SEMUA_SEL if s not in badan]
    if not kosong:
        return None                     # papan penuh -> pemain menang
    return pilih(kosong)

# KANTONG ACAK
def ambil():
    if not kantong:
        kantong.extend(SEMUA_JENIS)
        kocok(kantong)
    return kantong.pop()
`,
      penjelasan: `
**Bagian 1** contoh kode mengukur rata-rata percobaan tolak-ulang di papan game ular PBO (26 × 15 = 390 sel). Dengan ular 6 ruas, rata-ratanya 1,0. Dengan 300 ruas, 4,3. Dengan 380 ruas, 38,2. Dengan 389 ruas, hampir 395, dan semuanya dekat dengan rumus 1/(1 − f). Kalau ular memenuhi 390 sel, tolak-ulang tidak pernah berhenti. Memilih dari daftar sel kosong selalu selesai dalam sekali pilih.

**Bagian 2** membandingkan 1.000 bonus dari lima jenis. Jumlah "perisai" hampir sama: 195 dengan acak murni dan 200 dengan kantong acak. Bedanya ada di jeda terpanjang: 38 bonus berturut-turut tanpa perisai dengan acak murni, dan paling lama 8 dengan kantong acak. Rata-ratanya sama, tetapi pengalamannya sangat berbeda.

**Bagian 3** memperlihatkan bahwa benih 42 selalu menghasilkan susunan rintangan yang sama, sedangkan benih 43 menghasilkan susunan lain.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memunculkan apel: acak murni, tolak-ulang,
# daftar sel kosong, dan kantong acak
# ============================================
import random

KOLOM, BARIS = 26, 15            # papan game ular PBO: 1300x750, sel 50 px
SEMUA = [(c, r) for c in range(KOLOM) for r in range(BARIS)]


def tolak_ulang(badan, rng):
    coba = 0
    while True:
        coba += 1
        sel = (rng.randrange(KOLOM), rng.randrange(BARIS))
        if sel not in badan:
            return sel, coba


def dari_sel_kosong(badan, rng):
    kosong = [s for s in SEMUA if s not in badan]
    return rng.choice(kosong), 1


# --------------------------------------------
# 1. Berapa percobaan sampai dapat sel kosong?
# --------------------------------------------
rng = random.Random(2025)
print("--- 1. papan 26 x 15 = 390 sel ---")
print(f"{'panjang ular':>12}{'terisi':>8}{'rata-rata coba':>16}{'teori':>8}")
for panjang in (6, 100, 300, 380, 389):
    badan = set(SEMUA[:panjang])
    rata = sum(tolak_ulang(badan, rng)[1] for _ in range(2000)) / 2000
    f = panjang / len(SEMUA)
    print(f"{panjang:>12}{f:>8.1%}{rata:>16.1f}{1 / (1 - f):>8.1f}")
print("ular sepanjang 390 : tolak-ulang tidak akan pernah selesai")
print("daftar sel kosong  : selalu 1 kali pilih; kalau daftarnya kosong, pemain menang")
print()

# --------------------------------------------
# 2. Acak murni vs kantong acak (shuffle bag)
#    lima jenis bonus; berapa lama paling lama
#    menunggu jenis tertentu?
# --------------------------------------------
JENIS = ["kecepatan", "perisai", "magnet", "skor x2", "perlambat"]


def acak_murni(n, rng):
    return [rng.choice(JENIS) for _ in range(n)]


def kantong(n, rng):
    hasil = []
    while len(hasil) < n:
        isi = JENIS[:]
        rng.shuffle(isi)
        hasil += isi
    return hasil[:n]


def jeda_terpanjang(urutan, jenis):
    terpanjang = jalan = 0
    for x in urutan:
        jalan = 0 if x == jenis else jalan + 1
        terpanjang = max(terpanjang, jalan)
    return terpanjang


print("--- 2. 1.000 kali bonus muncul, menunggu 'perisai' ---")
for nama, f in (("acak murni", acak_murni), ("kantong acak", kantong)):
    u = f(1000, random.Random(11))
    print(f"{nama:<13} muncul {u.count('perisai'):>3} kali, jeda terpanjang {jeda_terpanjang(u, 'perisai'):>2} bonus")
print()

# --------------------------------------------
# 3. Benih yang sama = level yang sama
# --------------------------------------------
def level(benih):
    r = random.Random(benih)
    return sorted(r.sample(SEMUA, 4))


print("--- 3. rintangan level dari benih ---")
print("benih 42 :", level(42))
print("benih 42 :", level(42), "(sama persis)")
print("benih 43 :", level(43))`
  },

  output: `--- 1. papan 26 x 15 = 390 sel ---
panjang ular  terisi  rata-rata coba   teori
           6    1.5%             1.0     1.0
         100   25.6%             1.4     1.3
         300   76.9%             4.3     4.3
         380   97.4%            38.2    39.0
         389   99.7%           394.6   390.0
ular sepanjang 390 : tolak-ulang tidak akan pernah selesai
daftar sel kosong  : selalu 1 kali pilih; kalau daftarnya kosong, pemain menang

--- 2. 1.000 kali bonus muncul, menunggu 'perisai' ---
acak murni    muncul 195 kali, jeda terpanjang 38 bonus
kantong acak  muncul 200 kali, jeda terpanjang  8 bonus

--- 3. rintangan level dari benih ---
benih 42 : [(0, 12), (3, 12), (21, 12), (25, 4)]
benih 42 : [(0, 12), (3, 12), (21, 12), (25, 4)] (sama persis)
benih 43 : [(1, 4), (4, 13), (9, 11), (23, 11)]`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `\`newApple()\` di \`GamePanel\` memakai cara pertama, acak murni: kolom dari \`random.nextInt(26)\` dan baris dari \`random.nextInt(15)\`, tanpa memeriksa badan ular. Saat method aslinya dijalankan 100.000 kali dengan ular 6 ruas, apel muncul di atas badan **1.527 kali (1,53%)**, sesuai perkiraan 6/390 = 1,54%. Makin panjang ular, makin sering. Saat ular mencapai 100 ruas, sekitar seperempat apel muncul di atas badannya.

Apel di atas badan memberi dua masalah. Apel bisa tertutup gambar ular, karena \`draw()\` menggambar apel lebih dulu lalu ular di atasnya. Selain itu, kepala harus menunggu ekor lewat sebelum bisa memakannya.

Perbaikan yang dianjurkan adalah cara ketiga: bangun daftar sel yang tidak ditempati badan, lalu pilih satu. Dengan papan hanya 390 sel, membangun daftar ini di setiap spawn sama sekali tidak terasa. Perbaikan ini juga memberi tempat yang wajar untuk kondisi yang belum pernah ditangani game ini, yaitu **ular yang memenuhi seluruh papan**. Ketika daftar sel kosong habis, pemain menang.

\`Random\` di game ini dibuat tanpa benih, sehingga setiap permainan berbeda. Untuk menelusuri bug seperti apel di pojok yang dibahas di topik tabrakan, membuat \`new Random(benih)\` dan mencetak benihnya akan memudahkan mengulang permainan yang sama persis.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memunculkan benda di posisi acak tanpa memeriksa apakah tempat itu sah.',
      kenapa: 'Benda bisa muncul di dalam dinding, di atas pemain, atau di atas benda lain, dan peluangnya naik seiring papan makin penuh.',
      benar: 'Pilih dari daftar posisi yang sah, atau tolak-ulang dengan batas percobaan dan penanganan kalau tidak ada tempat.'
    },
    {
      salah: 'Memakai tolak-ulang tanpa batas.',
      kenapa: 'Kalau tidak ada posisi yang sah, perulangan tidak pernah berhenti dan game membeku.',
      benar: 'Batasi jumlah percobaan, atau gunakan daftar posisi sah yang bisa diperiksa kosong atau tidak.'
    },
    {
      salah: 'Mengandalkan acak murni untuk hal yang sangat dirasakan pemain.',
      kenapa: 'Rangkaian sial yang wajar secara statistik terasa tidak adil, dan pemain bisa berhenti bermain.',
      benar: 'Pakai kantong acak, peluang yang naik setelah gagal, atau jaminan minimum.'
    },
    {
      salah: 'Memakai satu pembangkit acak global untuk semua sistem.',
      kenapa: 'Menambah efek partikel atau mengubah urutan kode menggeser urutan bilangan acak, sehingga level dari benih yang sama ikut berubah.',
      benar: 'Gunakan pembangkit terpisah dengan benih sendiri untuk level, hadiah, dan efek visual.'
    },
    {
      salah: 'Menampilkan peluang hadiah yang tidak sesuai dengan tabel di kode.',
      kenapa: 'Pemain dirugikan, dan di beberapa negara keterbukaan peluang hadiah berbayar sudah diatur.',
      benar: 'Ambil angka yang ditampilkan langsung dari tabel bobot yang dipakai, dan uji dengan simulasi.'
    }
  ],

  analogi: `Bayangkan **panitia undian doorprize** di acara kampus.

Cara pertama, panitia **menunjuk kursi secara acak dengan mata tertutup**. Kadang yang ditunjuk kursi kosong atau panitia sendiri. Itulah **acak murni tanpa pemeriksaan**.

Cara kedua, panitia **menunjuk ulang** setiap kali kena kursi kosong. Tidak masalah saat ruangan penuh peserta, tetapi saat acara hampir selesai dan kursi tinggal sedikit yang terisi, panitia bisa menunjuk puluhan kali. Kalau semua peserta sudah pulang, panitia tidak akan pernah selesai. Itulah **tolak-ulang**.

Cara ketiga, panitia **menulis nama semua peserta yang hadir di kertas, memasukkannya ke toples**, lalu mengambil satu. Sekali ambil, selalu sah. Itulah **memilih dari himpunan sah**.

Kalau setiap peserta harus menang tepat sekali sebelum ada yang menang dua kali, kertas yang sudah diambil tidak dikembalikan sampai toples kosong. Itulah **kantong acak**.`,

  latihan: [
    'Hitung rata-rata percobaan tolak-ulang saat papan terisi 50%, 90%, dan 99%.',
    'Pada contoh kode, kenapa jumlah perisai hampir sama tetapi jeda terpanjangnya sangat berbeda?',
    'Tulis fungsi tabel loot berbobot dan buktikan dengan 100.000 simulasi bahwa peluangnya sesuai bobot.',
    'Kenapa pembangkit acak untuk level sebaiknya dipisah dari pembangkit untuk efek visual?',
    'Ubah newApple() di game ular PBO agar memilih dari sel kosong dan menangani papan penuh.',
    'Bangkitkan gua dengan random walk berbenih, lalu tunjukkan bahwa benih yang sama menghasilkan gua yang sama.'
  ]
});

TOPICS.push({
  id: 'game-desain',
  judul: 'Desain Game, Kurva Kesulitan & Game Feel',
  kategori: 'game',
  tag: ['core loop', 'MDA', 'flow', 'kurva kesulitan', 'game feel', 'umpan balik', 'playtesting', 'metrik'],
  ringkas: 'Kode yang benar belum tentu menghasilkan game yang menyenangkan; desain game mengatur apa yang dilakukan pemain berulang-ulang, seberapa cepat tantangan naik, dan bagaimana setiap aksi terasa.',

  fungsi: `**Menerjemahkan pengalaman yang ingin dirasakan pemain menjadi aturan, angka, dan umpan balik yang bisa diprogram dan diuji.**

Terpakai di:

- **Merancang game baru** — menentukan aksi inti dan apa yang membuat pemain ingin mengulang
- **Menyetel angka** — kecepatan, nyawa, skor, peluang
- **Memoles** — efek suara, getaran layar, animasi kecil yang membuat aksi terasa berbobot
- **Menguji dengan pemain** — melihat di mana pemain bingung, bosan, atau menyerah

Programmer game sering diminta mengubah satu angka dan melihat hasilnya. Memahami alasan di balik angka itu membuat perubahan lebih terarah.`,

  feynman: {
    inti: `Game yang baik seperti **wahana permainan**. Pertama ada **aksi inti** yang diulang terus: di game ular, belok, makan, tumbuh, lalu ulangi. Lalu ada **kurva tantangan**. Kalau terlalu mudah, pemain bosan. Kalau terlalu sulit, pemain frustrasi. Di antara keduanya ada **flow**, keadaan ketika pemain tenggelam dalam permainan dan lupa waktu.

Tantangan yang baik naik **sedikit demi sedikit**, mengikuti kemampuan pemain yang juga terus naik. Lonjakan tiba-tiba terasa seperti tembok.

Lalu ada **rasa**. Tombol yang ditekan harus langsung dijawab dengan sesuatu: suara, kilatan, atau gerakan kecil. Itulah yang membedakan game yang terasa "renyah" dari game yang terasa "lembek", walaupun aturannya sama persis.`,
    istilah: [
      { awam: 'aksi yang diulang terus', teknis: 'core loop' },
      { awam: 'aturan → perilaku → perasaan', teknis: 'kerangka MDA (Mechanics, Dynamics, Aesthetics)' },
      { awam: 'tenggelam dalam permainan', teknis: 'flow' },
      { awam: 'seberapa cepat tantangan naik', teknis: 'kurva kesulitan' },
      { awam: 'rasa renyah saat menekan tombol', teknis: 'game feel / juice' }
    ],
    uji: [
      'Apa core loop game ular, dan bagian mana yang membuat pemain ingin mengulang?',
      'Kenapa kecepatan tetap 200 ms membuat game ular PBO cepat terasa membosankan bagi pemain yang sudah mahir?',
      'Kenapa kurva bertangga terasa lebih "kasar" daripada kurva asimtotik walaupun ujungnya sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang kurva kesulitan untuk game sederhana, menambahkan umpan balik pada aksi pemain, dan mengujinya dengan pemain sungguhan.',
    alat: ['Game kecil yang sudah bisa dimainkan', 'Lembar kerja', '3–5 teman untuk mencoba'],
    langkah: [
      { judul: 'Tulis core loop dalam satu kalimat',
        isi: `Contoh: "Arahkan ular ke apel, makan, tumbuh, hindari tubuh sendiri." Kalau tidak bisa diringkas satu kalimat, intinya belum jelas.` },
      { judul: 'Tentukan rasa yang dituju',
        isi: `Dengan kerangka MDA, mulai dari perasaan yang ingin dirasakan pemain, misalnya tegang tetapi adil. Lalu turunkan ke perilaku yang diharapkan, dan dari situ ke aturan serta angkanya.` },
      { judul: 'Rancang kurva kesulitan',
        isi: `Pilih parameter yang naik seiring kemajuan, misalnya kecepatan. Tentukan nilai awal, nilai batas, dan bentuk kurvanya. Hindari lonjakan besar dari satu langkah ke langkah berikutnya.` },
      { judul: 'Tambahkan umpan balik',
        isi: `Setiap aksi penting harus terasa: suara saat makan, kilatan pada skor, getaran kecil saat kalah, dan jeda singkat sebelum layar game over muncul.` },
      { judul: 'Uji dengan pemain',
        isi: `Minta teman bermain tanpa penjelasan. Catat skor, lama bermain, di mana mereka kalah, dan apakah mereka ingin bermain lagi. Jangan membela desainmu saat mereka bermain. Cukup amati.` }
    ],
    cek: [
      'Core loop tertulis dalam satu kalimat',
      'Ada tabel nilai kesulitan beserta batas atasnya',
      'Setiap aksi penting punya umpan balik visual atau suara',
      'Ada catatan hasil uji dari minimal tiga pemain'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari aturan ke perasaan',

  konsep: `
**Core loop**

Core loop adalah rangkaian aksi terkecil yang diulang pemain sepanjang permainan. Di game ular: belok, makan, tumbuh. Kalau core loop sudah menyenangkan dalam 30 detik pertama, fitur lain menambah kedalaman. Kalau tidak, fitur sebanyak apa pun sulit menolongnya.

**Kerangka MDA (Hunicke, LeBlanc & Zubek, 2004)**

| Lapisan | Arti | Contoh di game ular |
|---|---|---|
| Mechanics | aturan dan angka di kode | ular maju satu sel per tik; makan apel menambah satu ruas |
| Dynamics | perilaku yang muncul saat aturan dimainkan | pemain mulai berputar di pinggir papan agar tidak menabrak diri sendiri |
| Aesthetics | perasaan pemain | tegang ketika ular panjang dan ruang makin sempit |

Desainer bekerja dari aturan menuju perasaan, sedangkan pemain mengalaminya dari perasaan dulu. Karena itu desain dimulai dari perasaan yang dituju, lalu diturunkan menjadi aturan.

**Flow dan kurva kesulitan**

Csikszentmihalyi menggambarkan flow sebagai keadaan ketika tantangan seimbang dengan kemampuan. Kemampuan pemain naik selama bermain, jadi tantangan juga harus naik. Bentuk kurvanya berpengaruh:

| Bentuk | Sifat |
|---|---|
| Tetap | mudah dipahami, tetapi cepat membosankan bagi pemain mahir |
| Linear | naik terus dengan laju sama, lalu menabrak batas secara tiba-tiba |
| Bertangga | jelas terasa sebagai "level baru", tetapi setiap anak tangga adalah lonjakan |
| Asimtotik | naik cepat di awal lalu melandai mendekati batas, sehingga terasa halus |

Banyak game juga menyelipkan **jeda tegangan**: setelah bagian sulit, ada bagian yang lebih ringan agar pemain bisa bernapas.

**Game feel**

Game feel adalah rasa responsif dan berbobot dari setiap aksi. Tekniknya antara lain:

- **Respons instan** — input dijawab di frame berikutnya, sekecil apa pun jawabannya
- **Umpan balik berlapis** — suara, partikel, angka skor yang membesar sebentar
- **Getaran layar dan jeda singkat** saat terkena serangan atau kalah, supaya kejadian penting terasa
- **Toleransi** — batas tabrakan yang sedikit memihak pemain, atau tombol yang ditekan sedikit terlalu awal tetap diterima

**Playtesting dan metrik**

Uji dengan pemain sungguhan dan amati tanpa menjelaskan. Metrik sederhana sudah banyak berbicara: lama sesi, skor saat kalah, penyebab kalah, dan berapa persen pemain yang langsung bermain lagi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TIGA KURVA JEDA PER LANGKAH (ms) TERHADAP SKOR s
# dasar 200 ms (seperti game PBO), batas bawah 70 ms

linear(s)    = max(70, 200 - 6 * s)
bertangga(s) = max(70, 200 - 25 * (s // 5))
asimtotik(s) = 70 + (200 - 70) * exp(-s / 12)

# Ukuran kesulitan yang dirasakan pemain:
#   sel terlewat selama reaksi = waktu_reaksi / jeda
#   makin besar, makin sedikit waktu untuk berbelok
`,
      penjelasan: `
Contoh kode membandingkan jeda tetap 200 ms dari game PBO dengan tiga usulan kurva.

**Tabel 1**: semua kurva mulai di 200 ms. Linear turun 6 ms per apel sampai batas 70 ms di skor 22. Bertangga turun 25 ms setiap 5 apel. Asimtotik turun cepat di awal, lalu melandai: 126 ms di skor 10 dan 75 ms di skor 40.

**Tabel 2** menerjemahkan jeda ke pengalaman pemain. Dengan perkiraan waktu reaksi 250 ms, jeda 200 ms berarti ular maju sekitar 1,2 sel sebelum pemain sempat bereaksi. Di skor 40, semua kurva yang naik sudah di sekitar 3,3–3,6 sel, sehingga pemain harus merencanakan belokan lebih awal.

**Tabel 3** mengukur lonjakan terbesar antara dua apel berturut-turut. Kurva bertangga melonjak 25 ms sekaligus, sedangkan asimtotik paling besar 10,4 ms. Pemain lebih mudah beradaptasi dengan perubahan kecil yang terus-menerus daripada lonjakan besar yang tiba-tiba.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kurva kesulitan untuk game ular
# Game PBO memakai jeda tetap 200 ms per langkah.
# Tiga usulan kurva dibandingkan (angka REKAAN).
# ============================================
import math

REAKSI = 250          # ms, perkiraan waktu reaksi visual pemain kasual
DASAR, MINIMUM = 200, 70


def tetap(skor):
    return DASAR


def linear(skor):
    return max(MINIMUM, DASAR - 6 * skor)


def bertangga(skor):
    return max(MINIMUM, DASAR - 25 * (skor // 5))


def asimtotik(skor):
    return MINIMUM + (DASAR - MINIMUM) * math.exp(-skor / 12)


KURVA = {"tetap (asli)": tetap, "linear": linear, "bertangga": bertangga, "asimtotik": asimtotik}

print("--- 1. jeda per langkah (ms) menurut skor ---")
print(f"{'skor':>5}" + "".join(f"{n:>14}" for n in KURVA))
for skor in (0, 5, 10, 15, 20, 30, 40):
    print(f"{skor:>5}" + "".join(f"{f(skor):>14.0f}" for f in KURVA.values()))
print()

# --------------------------------------------
# 2. Berapa sel ular bergerak sebelum pemain
#    sempat bereaksi? (makin besar, makin sulit)
# --------------------------------------------
print(f"--- 2. sel yang terlewat selama reaksi {REAKSI} ms ---")
print(f"{'skor':>5}" + "".join(f"{n:>14}" for n in KURVA))
for skor in (0, 10, 20, 40):
    print(f"{skor:>5}" + "".join(f"{REAKSI / f(skor):>14.1f}" for f in KURVA.values()))
print()

# --------------------------------------------
# 3. Lompatan kesulitan terbesar antar apel
# --------------------------------------------
print("--- 3. lonjakan terbesar dari satu apel ke apel berikutnya ---")
for nama, f in KURVA.items():
    lonjak = max(f(s) - f(s + 1) for s in range(60))
    print(f"{nama:<14} {lonjak:5.1f} ms")`
  },

  output: `--- 1. jeda per langkah (ms) menurut skor ---
 skor  tetap (asli)        linear     bertangga     asimtotik
    0           200           200           200           200
    5           200           170           175           156
   10           200           140           150           126
   15           200           110           125           107
   20           200            80           100            95
   30           200            70            70            81
   40           200            70            70            75

--- 2. sel yang terlewat selama reaksi 250 ms ---
 skor  tetap (asli)        linear     bertangga     asimtotik
    0           1.2           1.2           1.2           1.2
   10           1.2           1.8           1.7           2.0
   20           1.2           3.1           2.5           2.6
   40           1.2           3.6           3.6           3.3

--- 3. lonjakan terbesar dari satu apel ke apel berikutnya ---
tetap (asli)     0.0 ms
linear           6.0 ms
bertangga       25.0 ms
asimtotik       10.4 ms`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Dilihat sebagai desain game, versi PBO ini sudah punya core loop yang utuh: belok, makan, tumbuh, dan hindari tubuh sendiri. Menu pembuka dengan \`CardLayout\` juga membuat permainan terasa lengkap. Yang belum ada adalah **kurva tantangan** dan **alasan untuk bermain lagi**:

- **Kecepatan tetap.** \`DELAY = 200\` tidak pernah berubah. Satu-satunya sumber kesulitan adalah tubuh yang makin panjang, dan pemain yang sudah menemukan pola berputar di pinggir papan akan cepat bosan. Kurva asimtotik di contoh kode bisa dipasang dengan memanggil \`timer.setDelay()\` setiap kali \`applesEaten\` bertambah.
- **Umpan balik minim.** Makan apel hanya menambah angka skor. Suara pendek, kilatan pada skor, atau ruas baru yang berkedip sebentar membuat setiap apel terasa sebagai pencapaian.
- **Kalah terasa mendadak.** Layar langsung menampilkan "Game Over" tanpa jeda atau tanda di mana ular menabrak. Bersama bug tabrakan dan bug arah yang dibahas di topik sebelumnya, pemain bisa merasa kalah tanpa sebab.
- **Tidak ada alasan untuk mengulang.** Tidak ada skor tertinggi yang disimpan dan tidak ada tombol untuk bermain lagi. Menyimpan skor tertinggi di berkas kecil, lalu menampilkannya di layar game over, adalah fitur termurah yang paling besar pengaruhnya terhadap keinginan bermain lagi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menambah fitur sebelum core loop terasa menyenangkan.',
      kenapa: 'Fitur tambahan tidak memperbaiki aksi inti yang membosankan. Ia hanya menambah hal yang harus dipelajari pemain.',
      benar: 'Buat prototipe aksi inti, uji dengan pemain, dan perbaiki sampai menyenangkan sebelum menambah fitur.'
    },
    {
      salah: 'Menaikkan kesulitan dengan lonjakan besar.',
      kenapa: 'Pemain yang tadinya berada di flow tiba-tiba menghadapi tembok, merasa gagal, lalu berhenti.',
      benar: 'Naikkan kesulitan sedikit demi sedikit, beri batas atas, dan selipkan bagian yang lebih ringan setelah bagian sulit.'
    },
    {
      salah: 'Menyetel kesulitan berdasarkan kemampuan pembuatnya sendiri.',
      kenapa: 'Pembuat game sudah memainkannya ratusan kali, sehingga yang terasa mudah baginya sering terlalu sulit bagi pemain baru.',
      benar: 'Uji dengan pemain yang belum pernah melihat game itu, dan amati tanpa memberi petunjuk.'
    },
    {
      salah: 'Mengabaikan umpan balik untuk aksi pemain.',
      kenapa: 'Tanpa suara, kilatan, atau gerakan kecil, pemain ragu apakah aksinya berhasil dan game terasa lembek.',
      benar: 'Beri setiap aksi penting umpan balik langsung, berlapis dari visual dan suara.'
    },
    {
      salah: 'Membuat kekalahan terasa tidak adil.',
      kenapa: 'Pemain menerima kalah karena kesalahannya sendiri, tetapi berhenti bermain kalau kalah karena bug atau aturan yang tidak terlihat.',
      benar: 'Perbaiki bug tabrakan dan input lebih dulu, tunjukkan penyebab kekalahan, dan buat batas tabrakan sedikit memihak pemain.'
    }
  ],

  analogi: `Bayangkan **pelatih renang** yang mengajar anak-anak.

Pelatih yang baik tidak langsung menyuruh berenang di kolam dalam. Ia mulai di kolam dangkal, lalu memindahkan anak ke bagian yang sedikit lebih dalam **setiap kali mereka sudah nyaman**. Kalau terlalu cepat, anak panik. Kalau terlalu lama di kolam dangkal, anak bosan. Itulah **flow dan kurva kesulitan**.

Pelatih juga **langsung bereaksi** setiap kali anak berhasil: tepuk tangan, acungan jempol, atau peluit pendek. Tanpa itu, anak tidak yakin apakah gerakannya benar. Itulah **game feel dan umpan balik**.

Dan pelatih memperhatikan **apa yang benar-benar dilakukan anak di air**, bukan apa yang ia bayangkan akan dilakukan anak. Ada anak yang ternyata takut membuka mata di air, dan masalah itu tidak terlihat dari tepi kolam. Itulah **playtesting**.`,

  latihan: [
    'Tulis core loop tiga game yang kamu suka dalam satu kalimat masing-masing.',
    'Uraikan game ular dengan kerangka MDA: satu aturan, perilaku yang muncul darinya, dan perasaan yang ditimbulkan.',
    'Pada contoh kode, kenapa kurva bertangga punya lonjakan terbesar walaupun nilai akhirnya sama dengan kurva linear?',
    'Rancang kurva kesulitan untuk game ular dengan dua parameter, misalnya kecepatan dan rintangan, lalu buat tabelnya.',
    'Sebutkan lima umpan balik yang bisa ditambahkan ke game ular PBO tanpa mengubah aturannya.',
    'Uji game buatanmu dengan tiga teman, catat skor, lama bermain, penyebab kalah, dan apakah mereka bermain lagi, lalu tulis satu perubahan berdasarkan hasilnya.'
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — membuat game dengan sebuah
   framework, lalu merawatnya, diminta oleh deskripsi resmi
   Kurikulum 2021 tetapi belum ada di sini. Acuannya Godot 4
   (dokumentasi resminya: simpul, sinyal, urutan pemanggilan,
   user://). Godot TIDAK dijalankan untuk catatan ini; contoh
   Python meniru cara berpikirnya, bukan mesinnya.
   ============================================================ */

TOPICS.push({
  id: 'game-framework',
  judul: 'Membuat & Merawat Game dengan Framework',
  kategori: 'game',
  tag: ['framework game', 'Godot', 'scene tree', 'sinyal', 'simpanan game', 'uji regresi', 'telemetri'],
  ringkas: 'Framework mengurus gambar, suara, dan perulangan; kamu mengisi perilakunya. Setelah game terbit, pekerjaannya justru baru mulai: simpanan lama, bug lama, dan level yang ditinggalkan pemain.',

  fungsi: `**Menyelesaikan game lebih cepat, dan menjaganya tetap berjalan setelah dimainkan orang.**

Terpakai di:

- **Game pertama** — tidak perlu menulis pengolah gambar sendiri
- **Kerja tim** — perancang level dan pemrogram mengerjakan berkas berbeda
- **Pembaruan** — versi baru tidak merusak simpanan pemain
- **Penyeimbangan** — angka menunjukkan level yang terlalu sulit`,

  feynman: {
    inti: `Membuka warung bisa dengan dua cara. Kamu membangun gedung, memasang listrik, dan membuat kompor sendiri. Atau kamu **menyewa kios** yang semuanya sudah ada, dan tinggal memasak.

Kios itu framework. Bayarannya: ada aturan pemilik kios. Buka jam sekian, listrik lewat colokan ini. Bukan kamu yang memanggil kios; **kios yang memanggilmu**: "sudah buka, siapkan mejanya", "ada pembeli, layani".

Dan setelah warung ramai, pekerjaan terbesarnya bukan lagi memasak. Pelanggan lama membawa kupon yang kamu cetak tahun lalu, dan kupon itu harus tetap berlaku.`,
    istilah: [
      { awam: 'satuan penyusun game: gambar, suara, pemain', teknis: 'simpul (node)' },
      { awam: 'susunan simpul yang bisa dipakai ulang', teknis: 'scene' },
      { awam: 'pengumuman yang boleh didengar siapa saja', teknis: 'sinyal (signal)' },
      { awam: 'kerangka memanggil kodemu, bukan sebaliknya', teknis: 'inversion of control' },
      { awam: 'memastikan yang dulu benar masih benar', teknis: 'uji regresi' }
    ],
    uji: [
      'Kenapa apel tidak perlu mengenal papan skor?',
      'Apa yang harus ada di setiap berkas simpanan?',
      'Bagaimana rekaman permainan bisa menjadi uji?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun game kecil dari simpul dan sinyal, menyimpan dengan nomor versi, dan memeriksa perubahan dengan rekaman.',
    alat: ['Godot 4', 'Git', 'Python untuk contoh di sini'],
    langkah: [
      { judul: 'Susun pohonnya di kertas',
        isi: `Main, lalu Pemain, Musuh, Skor.` },
      { judul: 'Isi dua fungsi',
        isi: `\`_ready()\` sekali di awal, \`_process(delta)\` setiap bingkai.` },
      { judul: 'Hubungkan dengan sinyal',
        isi: `Yang terjadi diumumkan, yang peduli mendengarkan.` },
      { judul: 'Simpan dengan nomor versi',
        isi: `Sejak simpanan pertama, bukan nanti.` },
      { judul: 'Rekam beberapa permainan',
        isi: `Putar ulang setiap kali kode berubah.` }
    ],
    cek: [
      'Tidak ada simpul yang mencari simpul jauh lewat alamat panjang',
      'Simpanan versi lama masih bisa dibuka',
      'Bilangan acak memakai bibit yang dicatat',
      'Versi terbit diberi tag di Git'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu tanda lebih besar yang ditangkap sembilan belas rekaman',

  konsep: `
**Memilih framework**

| | Cocok untuk |
|---|---|
| Godot | 2D dan 3D kecil, gratis, ringan |
| Unity | lowongan kerja dan aset banyak |
| Unreal | 3D dengan gambar berat |
| Phaser | game di peramban |
| pygame | belajar perulangan game dari dasarnya |

Untuk tugas satu semester, pilih yang membuatmu sampai ke "bisa dimainkan" pada minggu kedua.

**Urutan pemanggilan di Godot**

\`_ready()\` dipanggil dari **anak dulu**, baru induknya, supaya saat induk siap, semua anaknya sudah ada. \`_process(delta)\` dipanggil dari induk dulu. Gerak yang menyangkut tabrakan ditaruh di \`_physics_process(delta)\` yang jedanya tetap; alasannya dibahas di Perulangan Game.

**Panggil ke bawah, umumkan ke atas**

Induk boleh memanggil anaknya langsung. Anak tidak memanggil induknya; ia memancarkan sinyal. Dengan begitu simpul Apel bisa dipindah ke game lain tanpa membawa papan skor.

**Merawat simpanan**

Setiap simpanan memuat nomor versi. Saat dibuka, ia dinaikkan **satu versi demi satu versi**. Simpanan dari versi yang lebih baru ditolak dengan kalimat jelas, bukan dibuka setengah. Tulis ke berkas sementara dulu, lalu ganti namanya, supaya mati listrik tidak merusaknya. Di Godot, letaknya di \`user://\`.

**Merawat kode**

Game sulit diuji dengan tangan karena ribuan keadaan. Kalau logikanya terpisah dari gambar dan acaknya berbibit, permainan bisa direkam sebagai daftar tombol, lalu diputar ulang. Hasil yang berubah tanpa disengaja berarti ada yang rusak.

**Mendengar pemain**

Catat hal yang bisa mengubah keputusan: level tempat mereka berhenti, jumlah percobaan, waktu. Minta izin, jangan catat identitas, dan beri pilihan untuk menolak.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`while d["versi"] < 3:
    d = NAIK[d["versi"]](d)
    d["versi"] += 1`,
      penjelasan: `
**Bagian 1**: siap dipanggil dari Gambar, Pemain, lalu Main. Proses dipanggil dengan urutan terbalik. Tidak satu pun dari pemanggilan itu ditulis pembuat gamenya.

**Bagian 2**: apel dimakan tiga kali, skor 30 dan bunyi tiga kali. Kode apel tidak menyebut keduanya.

**Bagian 3**: simpanan versi 1 naik ke 2, lalu ke 3, tanpa kehilangan skornya. Versi 4 ditolak dengan alasan.

**Bagian 4**: 300 permainan diputar ulang dan hasilnya sama persis. Lalu satu tanda diganti, dari "lebih besar atau sama" menjadi "lebih besar". **19 rekaman** berubah hasilnya: ular bisa keluar satu kotak dari papan. Sisanya, 281, tidak pernah menyentuh dinding kanan, jadi tidak tahu apa-apa.

**Bagian 5**: 14,2% pemain berhenti di level 4, dibanding paling tinggi 1% di level lain. Datanya buatan, dan levelnya memang dibuat terlalu sulit; yang ditunjukkan adalah cara menemukannya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kerangka game mini dengan cara berpikir
# Godot (simpul dan sinyal), lalu merawatnya.
# ============================================
import json
import random


class Simpul:
    def __init__(self, nama):
        self.nama, self.anak, self.induk, self.sinyal = nama, [], None, {}

    def tambah(self, s):
        self.anak.append(s)
        s.induk = self
        return s

    def sambung(self, nama, fungsi):
        self.sinyal.setdefault(nama, []).append(fungsi)

    def pancar(self, nama, *isi):
        for f in self.sinyal.get(nama, []):
            f(*isi)

    def siap(self):                   # diisi oleh pembuat game
        pass

    def proses(self, dt):
        pass

    def jalan_siap(self):
        for a in self.anak:
            a.jalan_siap()            # anak dulu, baru induk
        self.siap()

    def jalan_proses(self, dt):
        self.proses(dt)               # induk dulu, baru anak
        for a in list(self.anak):
            a.jalan_proses(dt)


CATATAN = []


class Lapor(Simpul):
    def siap(self):
        CATATAN.append("siap " + self.nama)

    def proses(self, dt):
        CATATAN.append("proses " + self.nama)


print("1) Kerangka memanggil kodemu, bukan sebaliknya")
akar = Lapor("Main")
akar.tambah(Lapor("Pemain")).tambah(Lapor("Gambar"))
akar.jalan_siap()
akar.jalan_proses(1 / 60)
print("  ", ", ".join(CATATAN))


class Apel(Simpul):
    pass


class Papan(Simpul):
    skor = 0

    def naik(self, n):
        self.skor += n


print("\n2) Sinyal: apel tidak perlu mengenal papan skor")
apel, papan, bunyi = Apel("Apel"), Papan("Skor"), []
apel.sambung("dimakan", papan.naik)
apel.sambung("dimakan", lambda n: bunyi.append("kriuk"))
for _ in range(3):
    apel.pancar("dimakan", 10)
print(f"   skor {papan.skor}, bunyi {len(bunyi)} kali;"
      " apel tidak menyebut keduanya")

print("\n3) Simpanan lama harus tetap bisa dibuka")


def v1_v2(d):
    d["pemain"] = {"skor": d.pop("skor"), "nyawa": 3}
    return d


def v2_v3(d):
    d["pemain"]["koin"] = d["pemain"]["skor"] // 10
    return d


NAIK = {1: v1_v2, 2: v2_v3}


def buka(teks):
    d = json.loads(teks)
    if d["versi"] > 3:
        return "ditolak: dibuat versi yang lebih baru"
    while d["versi"] < 3:
        d = NAIK[d["versi"]](d)
        d["versi"] += 1
    return d


for t in ('{"versi": 1, "skor": 250}',
          '{"versi": 2, "pemain": {"skor": 90, "nyawa": 1}}',
          '{"versi": 4, "pemain": {}}'):
    print("  ", buka(t))


def ular(bibit, tombol, tik=200, batas=26, pakai_sama=True):
    """Game ular tanpa gambar: papan 26 x 15."""
    r, arah = random.Random(bibit), (1, 0)
    badan = [(5, 7), (4, 7), (3, 7)]
    makan, skor = (r.randrange(26), r.randrange(15)), 0
    for t in range(tik):
        a = tombol.get(t, arah)
        if (a[0] + arah[0], a[1] + arah[1]) != (0, 0):
            arah = a
        k = badan[0][0] + arah[0], badan[0][1] + arah[1]
        luar = k[0] >= batas if pakai_sama else k[0] > batas
        if luar or k[0] < 0 or not 0 <= k[1] < 15 or k in badan[:-1]:
            return skor, t, "mati"
        badan.insert(0, k)
        if k == makan:
            skor += 1
            makan = r.randrange(26), r.randrange(15)
        else:
            badan.pop()
    return skor, tik, "hidup"


print("\n4) Rekaman main sebagai uji")
R = [(b, {i: random.Random(b * 99 + i).choice(
    [(1, 0), (-1, 0), (0, 1), (0, -1)]) for i in range(0, 200, 4)})
    for b in range(300)]
lama = [ular(b, t) for b, t in R]
print("   dijalankan lagi, hasil sama:", lama == [ular(b, t) for b, t in R])
baru = [ular(b, t, pakai_sama=False) for b, t in R]
beda = [i for i, (a, b) in enumerate(zip(lama, baru)) if a != b]
print(f"   '>=' diganti '>': {len(beda)} dari 300 rekaman berbeda")
i = beda[0]
print(f"   contoh rekaman {i}: {lama[i]} menjadi {baru[i]}")

print("\n5) Data pemain memilih apa yang dirapikan")
r = random.Random(8)
SULIT = [.05, .08, .10, .45, .14, .16]
sisa, gugur = 5000, []
for p in SULIT:
    x = coba = 0
    for _ in range(sisa):
        for k in range(1, 6):         # menyerah setelah 5 kali
            coba += 1
            if r.random() > p ** .5:
                x += 1
                break
    gugur.append((1 - x / sisa, coba / sisa))
    sisa = x
for i, (g, c) in enumerate(gugur, 1):
    print(f"   level {i}: berhenti main {g:5.1%},"
          f" rata-rata {c:.1f} percobaan",
          "<- periksa" if g > .05 else "")`
  },

  output: `1) Kerangka memanggil kodemu, bukan sebaliknya
   siap Gambar, siap Pemain, siap Main, proses Main, proses Pemain, proses Gambar

2) Sinyal: apel tidak perlu mengenal papan skor
   skor 30, bunyi 3 kali; apel tidak menyebut keduanya

3) Simpanan lama harus tetap bisa dibuka
   {'versi': 3, 'pemain': {'skor': 250, 'nyawa': 3, 'koin': 25}}
   {'versi': 3, 'pemain': {'skor': 90, 'nyawa': 1, 'koin': 9}}
   ditolak: dibuat versi yang lebih baru

4) Rekaman main sebagai uji
   dijalankan lagi, hasil sama: True
   '>=' diganti '>': 19 dari 300 rekaman berbeda
   contoh rekaman 27: (1, 20, 'mati') menjadi (1, 21, 'mati')

5) Data pemain memilih apa yang dirapikan
   level 1: berhenti main  0.0%, rata-rata 1.3 percobaan 
   level 2: berhenti main  0.3%, rata-rata 1.4 percobaan 
   level 3: berhenti main  0.3%, rata-rata 1.5 percobaan 
   level 4: berhenti main 14.2%, rata-rata 2.6 percobaan <- periksa
   level 5: berhenti main  0.7%, rata-rata 1.6 percobaan 
   level 6: berhenti main  1.0%, rata-rata 1.6 percobaan`,

  proyek: [
    {
      nama: 'Kalau game ular Swing-ku dipindah ke framework (proyek PBO)',
      isi: `Game ular dari proyek PBO-ku ditulis dengan Java Swing. Satu kelas berisi **196 baris** memegang semuanya: membaca tombol, menggerakkan ular, memeriksa tabrakan, menghitung skor, dan menggambar. Kususun ulang di atas kertas menurut cara Godot:

| Sekarang, di satu kelas | Menjadi |
|---|---|
| daftar posisi badan dan gerak | simpul Ular |
| letak apel acak | simpul Apel, memancarkan "dimakan" |
| teks skor | simpul Skor, mendengar "dimakan" |
| gambar layar kalah | scene tersendiri, mendengar "mati" |
| pengatur waktu 200 milidetik | simpul Timer |

Saat memindahkannya, yang tidak kupunya jadi terlihat:

- Setelah kalah, tidak ada cara mulai lagi selain menutup game
- Skor tertinggi tidak disimpan, jadi tidak ada alasan main dua kali
- Apel bisa muncul **di atas badan ular**
- Acaknya tidak berbibit, jadi tidak ada permainan yang bisa diputar ulang

Yang terakhir paling penting bagiku. Tiga yang pertama terlihat oleh pemain. Yang keempat hanya terasa saat aku mencoba memperbaiki tiga yang pertama tanpa merusak yang lain.

Rencana ini belum kukerjakan. Tetapi seandainya mulai sekarang, langkah pertamaku bukan memasang Godot, melainkan memisahkan logika ular dari gambarnya di Java. Kode yang sudah terpisah mudah dipindah ke mana pun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Belajar framework dari game impian',
      kenapa: 'Terlalu besar, berhenti di minggu ketiga.',
      benar: 'Buat ulang satu game kecil sampai selesai.'
    },
    {
      salah: 'Menyimpan tanpa nomor versi',
      kenapa: 'Pembaruan pertama merusak simpanan semua orang.',
      benar: 'Tulis versi sejak simpanan pertama.'
    },
    {
      salah: 'Simpul saling mencari lewat alamat panjang',
      kenapa: 'Memindah satu simpul merusak yang lain.',
      benar: 'Panggil ke bawah, pancarkan sinyal ke atas.'
    },
    {
      salah: 'Mengganti versi mesin di tengah proyek',
      kenapa: 'Banyak hal rusak sekaligus.',
      benar: 'Tetap di satu versi sampai terbit, dan naikkan di cabang terpisah.'
    }
  ],

  analogi: `Pertunjukan boneka. Panggung, lampu, dan tirainya milik gedung. Kamu membawa boneka dan ceritanya. Lonceng berbunyi, tirai dibuka, dan bonekamu mulai bergerak: bukan kamu yang membuka tirainya.`,

  latihan: [
    'Gambar pohon simpul untuk Pong dan tulis tiga sinyalnya.',
    'Tambahkan versi 4 yang menyimpan nama pemain, dan migrasinya.',
    'Tambahkan aturan "apel tidak boleh di badan ular". Berapa rekaman yang berubah, dan apakah itu bug?',
    'Pasang Godot dan buat satu kotak yang bergerak dengan tombol panah.'
  ]
});

TOPICS.push({
  id: 'game-lanjut',
  judul: 'Animasi Sprite, 3D, ECS & Multipemain',
  kategori: 'game',
  tag: [
    'sprite',
    'animasi',
    '3D',
    'proyeksi perspektif',
    'ECS',
    'multiplayer',
    'netcode',
    'GDD',
    'prediksi klien'
  ],
  ringkas: 'Empat langkah setelah game pertamamu jadi: gambar bergerak, ruang tiga dimensi, kode yang tumbuh rapi, dan bermain bersama.',
  fungsi: `**Menjembatani game latihan dan game yang sesungguhnya.**

Terpakai di:

- **Animasi sprite** — tokoh berjalan di hampir semua game 2D
- **Proyeksi 3D** — inti dari Unity, Unreal, dan Three.js
- **ECS** — game dengan ribuan musuh atau peluru
- **Multipemain** — kenapa lawanmu kadang terlihat berpindah tiba-tiba
- **GDD** — supaya tim membayangkan game yang sama`,
  feynman: {
    inti: `**Sprite**: buku gulir. Setiap 0,1 detik ganti halaman.

**3D**: rel kereta terlihat menyempit di kejauhan. Rumusnya hanya **dibagi jarak**. Dua kali lebih jauh, setengah lebih kecil.

**ECS**: jangan membuat silsilah keluarga "Musuh → MusuhTerbang → MusuhTerbangBerapi". Beri saja **stiker**: bisa terbang, terbakar, bernyawa. Satu benda boleh punya stiker apa pun.

**Multipemain**: kamu dan temanmu menonton pertandingan yang sama lewat telepon yang terlambat setengah detik. Game yang baik **menebak** gerakan di sela-selanya, lalu membetulkan tebakannya pelan-pelan.`,
    istilah: [
      {
        awam: 'halaman buku gulir',
        teknis: 'frame animasi'
      },
      {
        awam: 'dibagi jarak',
        teknis: 'proyeksi perspektif'
      },
      {
        awam: 'stiker di sebuah benda',
        teknis: 'komponen'
      },
      {
        awam: 'tukang yang mengurus satu jenis stiker',
        teknis: 'sistem'
      },
      {
        awam: 'menebak sebelum kabar datang',
        teknis: 'prediksi klien'
      },
      {
        awam: 'sumber kebenaran',
        teknis: 'server otoritatif'
      }
    ],
    uji: [
      'Kenapa frame animasi dihitung dari waktu, bukan dari jumlah gambar yang sudah digambar?',
      'Apa masalah pewarisan yang diselesaikan ECS?',
      'Kenapa klien tidak boleh menentukan sendiri "tembakanku kena"?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung proyeksi satu titik 3D, memindahkan musuh ke bentuk ECS, dan menjelaskan kenapa lag terlihat seperti lompatan.',
    alat: [
      'Python 3',
      'Godot atau Pygame untuk mencobanya (opsional)'
    ],
    langkah: [
      {
        judul: 'Tulis GDD satu halaman',
        isi: 'Kalimat utama, apa yang dilakukan pemain tiap 30 detik, cara menang, cara kalah, dan daftar yang **tidak** dibuat.'
      },
      {
        judul: 'Animasi dari waktu',
        isi: 'Hitung `frame = int(waktu / 0,1) % jumlah`. Coba di 30 dan 144 fps.'
      },
      {
        judul: 'Proyeksikan kubus',
        isi: 'Ambil delapan titik, bagi x dan y dengan z. Gambar di kertas.'
      },
      {
        judul: 'Pecah satu kelas musuh',
        isi: 'Tulis semua datanya, lalu kelompokkan menjadi posisi, gerak, nyawa, dan gambar.'
      },
      {
        judul: 'Tambahkan jenis baru',
        isi: 'Buat benda yang bergerak tetapi tidak punya nyawa. Di ECS, ini tidak butuh kelas baru.'
      },
      {
        judul: 'Tiru jaringan yang lambat',
        isi: 'Jalankan contoh kode, dan bandingkan tanpa tebakan dan dengan tebakan.'
      }
    ],
    cek: [
      'Animasi berjalan sama cepat di semua fps',
      'Menambah jenis musuh tidak mengubah kode lama',
      'Kamu bisa menyebut siapa yang memutuskan hasil tembakan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Lembar sprite** menyimpan semua gambar dalam satu berkas. Kartu grafis cukup memuat satu tekstur, jadi lebih cepat.

**Dari dunia 3D ke layar**

- Pindahkan dan putar benda (matriks model)
- Geser dunia supaya kamera di tengah (matriks pandang)
- Bagi dengan kedalaman (proyeksi)
- Sesuaikan ke piksel layar

**Shader** adalah program kecil di kartu grafis. *Vertex shader* mengurus titik sudut, *fragment shader* mengurus warna tiap piksel.

**ECS**

| Bagian | Isi | Contoh |
|---|---|---|
| Entity | nomor saja | 17 |
| Component | data tanpa fungsi | posisi, nyawa |
| System | fungsi tanpa data | gerakkan semua yang punya posisi dan kecepatan |

Data sejenis disimpan berdekatan, sehingga cache prosesor terpakai dengan baik.

**Multipemain**

| Teknik | Menyelesaikan |
|---|---|
| Server otoritatif | kecurangan: klien hanya mengirim niat |
| Prediksi klien | tombolmu terasa langsung bereaksi |
| Rekonsiliasi | tebakan yang salah dibetulkan |
| Interpolasi | pemain lain bergerak halus |
| Kompensasi lag | tembakan dinilai menurut yang kamu lihat |

Game cepat biasanya memakai **UDP**: posisi lama tidak ada gunanya dikirim ulang.

**GDD** (*Game Design Document*) bukan novel. Isinya: gagasan, *core loop*, aturan, kontrol, tampilan, suara, dan batas lingkup.

**Parallax: kesan jauh tanpa 3D**

Saat kamu naik kereta, pohon di dekat rel melesat, sedangkan gunung hampir diam. Game 2D menirunya dengan beberapa lapis latar yang bergeser dengan laju berbeda:

\`geser lapis = posisi kamera × faktor\`

Faktor 1 untuk tanah, 0,5 untuk pepohonan, dan 0,1 untuk gunung. Biayanya hampir tidak ada, tetapi dunianya langsung terasa dalam.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def ke_layar(x, y, z, fokus=300, lebar=640, tinggi=360):
    return round(lebar / 2 + x * fokus / z), round(tinggi / 2 - y * fokus / z)

for z in (2, 4, 8):
    print("jarak", z, "->", ke_layar(1, 1, z))`,
      penjelasan: `Setiap kali jaraknya dua kali lipat, titiknya mendekat ke tengah layar (320, 180) sebesar setengahnya. Itulah yang membuat rel terlihat bertemu.

Tanda minus pada y ada karena di layar angka y bertambah **ke bawah**, sedangkan di matematika ke atas. Lupa tanda ini membuat dunia terbalik.

Titik dengan z nol atau negatif ada di belakang kamera. Harus dibuang **sebelum** dibagi, kalau tidak hasilnya kacau atau galat.`
    }
  ],
  kode: {
    python: String.raw`import math

# ---------- 1. Animasi menurut waktu ----------
JALAN = ["diam", "kiri", "diam", "kanan"]
def frame(t, per=0.1):
    return JALAN[int(t / per + 1e-9) % len(JALAN)]
print("== Animasi setelah 0,75 detik ==")
for fps in (30, 144):
    print(fps, "fps ->", frame(round(0.75 * fps) / fps))

# ---------- 2. Kubus berputar, diproyeksikan ke huruf ----------
def gambar(sudut, L=46, T=15):
    layar = [[" "] * L for _ in range(T)]
    titik = []
    for x in (-1, 1):
        for y in (-1, 1):
            for z in (-1, 1):
                X = x * math.cos(sudut) + z * math.sin(sudut)
                Z = -x * math.sin(sudut) + z * math.cos(sudut) + 3.4
                titik.append((L / 2 + X * 36 / Z, T / 2 - y * 13 / Z))
    for i in range(8):
        for j in range(i):
            if bin(i ^ j).count("1") == 1:                 # rusuk: beda tepat satu koordinat
                for n in range(41):
                    a = n / 40
                    px = titik[i][0] * a + titik[j][0] * (1 - a)
                    py = titik[i][1] * a + titik[j][1] * (1 - a)
                    layar[int(py)][int(px)] = "#" if n in (0, 40) else "."
    return "\n".join("".join(b).rstrip() for b in layar)
print("\n== Kubus diputar 0,5 radian ==")
print(gambar(0.5))

# ---------- 3. ECS ----------
posisi, gerak, nyawa = {}, {}, {}
posisi[1], gerak[1], nyawa[1] = [0, 0], (2, 0), 3          # musuh
posisi[2], gerak[2] = [9, 0], (-1, 0)                      # awan: bergerak, tanpa nyawa
posisi[3], nyawa[3] = [6, 0], 5                            # tembok: bernyawa, diam
for _ in range(3):
    for e in posisi.keys() & gerak.keys():
        posisi[e][0] += gerak[e][0]
print("\n== ECS setelah 3 langkah ==")
print("posisi", posisi, "| yang bisa diserang:", sorted(nyawa))

# ---------- 4. Kabar posisi tiap 0,2 detik, terlambat 0,1 detik ----------
def asli(t):
    return 100 * t if t < 0.6 else 60 - 100 * (t - 0.6)    # lari, lalu berbalik di 0,6 detik
def galat(tebak):
    jumlah, terbesar, sebelum, lompat = 0, 0, None, 0
    for i in range(12, 61):
        t = i / 50
        kabar = math.floor((t - 0.1) / 0.2 + 1e-9) * 0.2
        x = asli(kabar)
        if tebak and kabar >= 0.2:
            x += (asli(kabar) - asli(kabar - 0.2)) / 0.2 * (t - kabar)
        jumlah += abs(x - asli(t)); terbesar = max(terbesar, abs(x - asli(t)))
    return jumlah / 49, terbesar
print("\n== Lawan di layarmu, meleset berapa piksel? ==")
for nama, m in (("posisi terakhir saja", False), ("ditebak dari kecepatan", True)):
    print(nama.ljust(23), "rata-rata %4.1f, terburuk %4.1f" % galat(m))`
  },
  output: `== Animasi setelah 0,75 detik ==
30 fps -> kanan
144 fps -> kanan

== Kubus diputar 0,5 radian ==

                    ............
         ............         ....
      #.......                .  ...
      .      ......#...............#
      .            .          .    .
      .            .          .    .
      .            .          .    .
      .            .          .    .
      .            .          .    .
      .      ......#................
      #.......                .  ...
         ............         ....
                    ............


== ECS setelah 3 langkah ==
posisi {1: [6, 0], 2: [6, 0], 3: [6, 0]} | yang bisa diserang: [1, 3]

== Lawan di layarmu, meleset berapa piksel? ==
posisi terakhir saja    rata-rata 18.1, terburuk 28.0
ditebak dari kecepatan  rata-rata 10.2, terburuk 56.0`,
  proyek: [
    {
      nama: 'Ular berantai kelas (game ular, PBO)',
      isi: `Game ular Java Swing-ku punya satu panel yang menyimpan semuanya: badan ular, apel, skor, arah, dan gambarnya. Untuk satu ular, itu wajar. Kalau ditambah ular lawan dan rintangan yang bergerak, semuanya harus digandakan.

Dengan cara ECS, "badan" menjadi komponen. Ular pemain dan ular lawan sama-sama punya badan dan arah. Bedanya hanya satu komponen: yang satu punya "dikendalikan tombol", yang lain punya "dikendalikan mesin".`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengganti frame animasi setiap kali layar digambar.',
      kenapa: 'Di layar 144 Hz, tokohnya berjalan hampir lima kali lebih cepat daripada di 30 fps.',
      benar: 'Hitung frame dari waktu yang berlalu.'
    },
    {
      salah: 'Memakai ECS untuk game sekecil Pong.',
      kenapa: 'Tiga benda tidak butuh arsitektur. Kodenya malah lebih panjang.',
      benar: 'Mulai sederhana. Pindah saat jenis benda dan gabungannya mulai banyak.'
    },
    {
      salah: 'Percaya pada posisi dan skor yang dikirim klien.',
      kenapa: 'Klien bisa diubah pemainnya, dan kecurangannya merusak permainan semua orang.',
      benar: 'Klien mengirim tombol yang ditekan. Server menghitung hasilnya.'
    }
  ],
  analogi: `Bayangkan pertunjukan teater boneka jarak jauh.

**Sprite** adalah beberapa boneka dengan pose berbeda yang ditukar cepat. **3D** adalah menaruh boneka yang sama lebih jauh dari penonton. **ECS** adalah kotak perlengkapan: topi, sayap, pedang, tempelkan ke boneka mana pun. **Multipemain** adalah dua panggung yang disambung telepon: dalangnya menggerakkan boneka sesuai perkiraan, lalu menyesuaikan pelan-pelan saat kabarnya tiba, supaya penonton tidak melihat boneka melompat.`,
  latihan: [
    'Tulis GDD satu halaman untuk game yang selesai dalam sebulan. Sertakan lima hal yang tidak akan dibuat.',
    'Tambahkan komponen racun yang mengurangi nyawa setiap langkah. Kode lama mana yang berubah?',
    'Kenapa tebakan dari kecepatan paling salah tepat setelah lawan berbalik arah?',
    'Hitung posisi layar titik (2, 1, 5) dengan fokus 300 di layar 800 × 600.'
  ]
});
