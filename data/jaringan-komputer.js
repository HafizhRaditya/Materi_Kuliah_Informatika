/* ============================================================
   jaringan-komputer.js — materi Jaringan Komputer (Semester 3)

   Disusun dari berkas kuliah sendiri:
     - Wireshark Jarkom_*.docx   analisis paket per lapisan OSI,
                                 lengkap dengan pembedahan Frame 20
     - Quiz Jaringan Komputer 2_*.docx  perancangan pengalamatan IP:
                                 VLSM, perbandingan dengan FLSM,
                                 CIDR, dan summarization

   Kedua berkas itu menentukan cakupan materi di sini. Topik model
   OSI dan TCP/IP disusun sebagai landasan yang dipakai kedua tugas
   tersebut, sehingga urutannya: model dulu, lalu pengalamatan,
   lalu analisis paket.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Konsep".

   Topik kelima (router MikroTik: user, DHCP, NAT, firewall)
   disusun dari laporan Praktikum Jaringan Komputer semester 4
   yang sebelumnya terlewat -- keterangannya ada di kepala
   bagian tambahan di bawah.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - jarkom-routing
     - jarkom-vlan-ipv6-wifi
   ============================================================ */

TOPICS.push({
  id: 'jarkom-osi-tcpip',
  judul: 'Model OSI & TCP/IP',
  kategori: 'jaringan-komputer',
  tag: ['OSI', 'TCP/IP', 'lapisan', 'enkapsulasi', 'protokol', 'PDU'],
  ringkas: 'Tujuh lapisan yang membuat jaringan bisa dibangun sepotong demi sepotong.',

  fungsi: `**Memisahkan masalah jaringan menjadi lapisan, supaya bisa ditelusuri berurutan.**

Terpakai di:

- **Menelusuri masalah** — periksa lapisan bawah dulu, jangan menebak acak
- **Membaca hasil Wireshark** — tiap lapisan punya headernya sendiri
- **Memahami perangkat** — switch bekerja di lapisan 2, router di lapisan 3
- **Berbicara dengan teknisi** — "masalahnya di layer 3" langsung dipahami

Manfaat terbesarnya bukan hafalan tujuh lapisan, melainkan **urutan pemeriksaan**.

Ketika sesuatu tidak jalan, periksa dari bawah: kabel dan sinyal, alamat MAC, alamat IP, port, lalu aplikasinya. Ini menghemat berjam-jam dibanding mencoba-coba.`,

  feynman: {
    inti: `Mengirim data seperti **mengirim paket lewat pos**. Isinya dibungkus amplop, amplop dimasukkan kardus, kardus diberi label kurir. Setiap pembungkus punya labelnya sendiri dan dibaca oleh petugas yang berbeda. Itulah **lapisan** jaringan.

Petugas yang hanya membaca label kota (IP) dan nomor loket (port) tidak tahu apa pun tentang pesan yang dititipkan langsung ke **tetangga sebelah** tanpa lewat kantor pos. Percakapan antar-tetangga itu terjadi di lapisan yang lebih bawah (alamat MAC).

Karena itu, saat ada yang gagal, pertanyaan pertamanya selalu: **gagal di lapisan mana?** Nama yang tidak ditemukan, koneksi yang menggantung, dan kabel yang tercabut adalah tiga masalah yang sangat berbeda.`,
    istilah: [
      { awam: 'pembungkus berlapis', teknis: 'enkapsulasi' },
      { awam: 'label kota', teknis: 'alamat IP (lapisan 3)' },
      { awam: 'nomor loket', teknis: 'port TCP/UDP (lapisan 4)' },
      { awam: 'titip ke tetangga sebelah', teknis: 'alamat MAC (lapisan 2)' },
      { awam: 'mencari alamat dari nama', teknis: 'DNS' },
      { awam: 'menyaring berdasarkan label', teknis: 'firewall IP' }
    ],
    uji: [
      'Kenapa Winbox masih bisa tersambung ke router yang alamat IP-nya 0.0.0.0?',
      'Galat ERR_NAME_NOT_RESOLVED terjadi di lapisan mana?',
      'Kenapa aturan firewall IP tidak bisa menghentikan koneksi lewat alamat MAC?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menelusuri masalah jaringan lapis demi lapis, dan mengenali header tiap lapisan pada paket sungguhan.`,
    alat: [
      'Terminal',
      'Wireshark'
    ],
    langkah: [
      { judul: 'Hafal urutannya lewat pemakaian, bukan jembatan keledai',
        isi: `Tujuh lapisan OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application.

TCP/IP menyederhanakannya jadi empat: Network Access, Internet, Transport, Application.

Kamu akan hafal sendiri setelah beberapa kali menelusuri masalah. Jangan buang waktu menghafal di awal.` },
      { judul: 'Telusuri dari lapisan paling bawah',
        isi: `- **Lapisan 1** — kabel tercolok? lampu menyala? WiFi tersambung?
- **Lapisan 2** — \`arp -a\` menunjukkan tetangga di jaringan lokal
- **Lapisan 3** — \`ping\` ke gateway, lalu ke luar
- **Lapisan 4** — \`telnet host 80\` atau \`nc -zv host 80\` untuk memeriksa port
- **Lapisan 7** — baru di sini periksa aplikasinya

Berhenti di lapisan pertama yang gagal. Memeriksa aplikasi saat kabelnya lepas adalah pemborosan waktu yang paling sering terjadi.` },
      { judul: 'Lihat pembungkusan di Wireshark',
        isi: `Tangkap satu paket HTTP, lalu buka panel rinciannya.

Kamu akan melihat lapisan bersarang: Ethernet membungkus IP, IP membungkus TCP, TCP membungkus HTTP.

Klik tiap lapisan dan perhatikan bagian byte mana yang tersorot. Ini penjelasan enkapsulasi yang paling jelas yang bisa kamu dapatkan.` },
      { judul: 'Bandingkan TCP dan UDP',
        isi: `- **TCP** — ada jabat tangan, urutan dijaga, yang hilang dikirim ulang. Untuk web, surel, transfer berkas
- **UDP** — kirim saja, tanpa jaminan. Untuk DNS, panggilan suara, permainan

Tangkap keduanya di Wireshark. Kamu akan melihat TCP punya jabat tangan tiga langkah; UDP langsung mengirim data.` },
      { judul: 'Amati jabat tangan TCP',
        isi: `Saring di Wireshark dengan \`tcp.flags.syn == 1\`.

Kamu akan melihat pola SYN, SYN-ACK, ACK sebelum data apa pun dikirim.

Ini yang membuat TCP lebih lambat memulai daripada UDP, dan alasan HTTP/3 beralih ke QUIC yang berbasis UDP.` },
      { judul: 'Cocokkan perangkat dengan lapisannya',
        isi: `- **hub** — lapisan 1, meneruskan ke semua port tanpa berpikir
- **switch** — lapisan 2, tahu alamat MAC dan meneruskan ke port yang tepat
- **router** — lapisan 3, meneruskan antar jaringan berdasarkan IP
- **firewall** — lapisan 3 sampai 7, tergantung jenisnya

Mengetahui ini menjelaskan kenapa switch tidak bisa menghubungkan dua jaringan berbeda.` }
    ],
    cek: [
      'Kamu bisa menyebutkan urutan pemeriksaan dari lapisan bawah ke atas',
      'Kamu bisa menunjukkan header Ethernet, IP, dan TCP pada satu paket di Wireshark',
      'Kamu sudah melihat jabat tangan tiga langkah TCP dengan mata sendiri'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Jaringan itu rumit: kabel, sinyal, alamat, rute, keandalan, enkripsi, tampilan. Menangani semuanya sekaligus mustahil. Jalan keluarnya **membaginya menjadi lapisan**, masing-masing dengan satu tanggung jawab.

**Model OSI — tujuh lapisan**

Dari atas ke bawah:

- **7. Application** — antarmuka bagi aplikasi. Protokolnya HTTP, FTP, SMTP, DNS.
- **6. Presentation** — bentuk data: enkripsi, kompresi, penyandian karakter.
- **5. Session** — membuka, menjaga, dan menutup sesi percakapan.
- **4. Transport** — pengiriman ujung ke ujung. **TCP** menjamin, **UDP** tidak. Di sinilah **port** dipakai.
- **3. Network** — pengalamatan logis dan **routing** antarjaringan. Protokolnya **IP**. Perangkatnya **router**.
- **2. Data Link** — pengiriman antar-perangkat pada satu jaringan lokal. Alamatnya **MAC**. Perangkatnya **switch**.
- **1. Physical** — bit sebagai sinyal listrik, cahaya, atau gelombang. Kabel dan konektor.

Cara menghafal dari bawah: **P**hysical, **D**ata link, **N**etwork, **T**ransport, **S**ession, **P**resentation, **A**pplication.

**Model TCP/IP — empat lapisan**

Model OSI adalah **acuan teoretis**. Yang benar-benar dipakai internet adalah **TCP/IP**:

- **Application** — menggabungkan lapisan 5, 6, 7 OSI
- **Transport** — sama dengan lapisan 4
- **Internet** — sama dengan lapisan 3
- **Network Access** — menggabungkan lapisan 1 dan 2

Bedanya bukan sekadar jumlah. **OSI dirancang lebih dulu lalu dicari penerapannya; TCP/IP tumbuh dari penerapan lalu dirumuskan.** Itu sebabnya TCP/IP lebih ringkas dan yang benar-benar dipakai, sementara OSI tetap dipakai sebagai bahasa bersama untuk membicarakan jaringan.

**Enkapsulasi**

Ini gagasan terpenting di topik ini. Saat data turun melewati lapisan, **setiap lapisan menambahkan header** miliknya sendiri:

- Application menghasilkan **data**
- Transport menambah header TCP → disebut **segment**
- Network menambah header IP → disebut **packet**
- Data Link menambah header dan trailer → disebut **frame**
- Physical mengirimnya sebagai **bit**

Di sisi penerima, prosesnya dibalik: tiap lapisan **melepas header miliknya** lalu meneruskan sisanya ke atas.

Nama-nama itu disebut **PDU** (*Protocol Data Unit*), dan sering ditanyakan: **segment, packet, frame, bit** — sesuai lapisannya.

**Kenapa berlapis itu berguna**

- **Satu lapisan bisa diganti tanpa menyentuh yang lain.** Berpindah dari kabel ke WiFi mengubah lapisan 1 dan 2 saja; aplikasimu tidak tahu-menahu.
- **Pembagian kerja jelas.** Pembuat aplikasi tidak perlu memikirkan sinyal listrik.
- **Melacak masalah jadi sistematis.** Kalau ping gagal tetapi kabel tersambung, kamu tahu masalahnya di lapisan 3 ke atas.

Ini gagasan **abstraksi bertingkat** yang sudah kamu temui di struktur komputer dan di OOP.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Enkapsulasi: tiap lapisan MENAMBAH header\n\n# Turun (pengirim):\n#   L7  data                          "Halo"\n#   L4  + header TCP    -> segment    [TCP|Halo]\n#   L3  + header IP     -> packet     [IP|TCP|Halo]\n#   L2  + header MAC    -> frame      [MAC|IP|TCP|Halo|FCS]\n#   L1  bit di kabel\n\n# Naik (penerima): tiap lapisan MELEPAS header miliknya\n#   dan meneruskan sisanya ke atas.\n\n# Nama PDU per lapisan: bit, frame, packet, segment, data',
      penjelasan: `
Perhatikan bahwa **setiap lapisan hanya membaca header miliknya sendiri**, lalu memperlakukan sisanya sebagai muatan yang tidak perlu ia pahami.

Router bekerja di lapisan 3. Ia membaca header IP untuk menentukan ke mana paket diteruskan, dan **sama sekali tidak peduli** apakah isinya HTTP, email, atau video. Bagi router, itu cuma deretan byte.

Inilah yang membuat jaringan bisa **dibangun sepotong demi sepotong** oleh pihak yang berbeda-beda. Perusahaan yang membuat router tidak perlu tahu aplikasi apa yang akan lewat, dan pembuat aplikasi tidak perlu tahu router mana yang akan dilewatinya.

Perhatikan juga bahwa **alamat berubah, tetapi tidak semuanya**:

- **Alamat IP** di header lapisan 3 **tetap sama** dari ujung ke ujung. Ia menyatakan tujuan akhir.
- **Alamat MAC** di header lapisan 2 **diganti di setiap lompatan**. Ia cuma menyatakan perangkat berikutnya di jalur.

Jadi paket yang berjalan dari laptopmu ke server kampus akan berganti alamat MAC berkali-kali — di router rumah, di router ISP, di setiap lompatan — sementara alamat IP tujuannya tidak pernah berubah.

Ini pembedaan yang sering ditanyakan, dan gambarannya sederhana: **alamat IP adalah alamat rumah tujuan, alamat MAC adalah nama kurir yang sedang memegang paketnya sekarang.**

Perhatikan pula **FCS** di ujung frame — *Frame Check Sequence*, sebuah kode pemeriksa kesalahan. Ini gagasan yang sama dengan paritas dan kode Hamming yang kamu pelajari di Orkom, dipakai di tempat berbeda.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menirukan enkapsulasi dan dekapsulasi
# ============================================

LAPISAN_OSI = [
    (7, "Application",  "HTTP, FTP, SMTP, DNS",    "data"),
    (6, "Presentation", "enkripsi, kompresi",      "data"),
    (5, "Session",      "buka/tutup sesi",         "data"),
    (4, "Transport",    "TCP, UDP, port",          "segment"),
    (3, "Network",      "IP, routing, router",     "packet"),
    (2, "Data Link",    "MAC, switch, frame",      "frame"),
    (1, "Physical",     "kabel, sinyal, bit",      "bit"),
]

print("--- model OSI ---")
print("  no  lapisan        isi                       PDU")
for no, nama, isi, pdu in LAPISAN_OSI:
    print("  " + str(no) + "   " + nama.ljust(14) +
          isi.ljust(26) + pdu)

print("")
print("--- padanan di model TCP/IP ---")
PADANAN = [
    ("Application",    "OSI 5, 6, 7"),
    ("Transport",      "OSI 4"),
    ("Internet",       "OSI 3"),
    ("Network Access", "OSI 1, 2"),
]
for nama, osi in PADANAN:
    print("  " + nama.ljust(18) + osi)


# ============================================
# Enkapsulasi
# ============================================
def enkapsulasi(pesan):
    langkah = []
    unit = pesan
    langkah.append((7, "data", unit))

    unit = "[TCP src=54321 dst=80]" + unit
    langkah.append((4, "segment", unit))

    unit = "[IP src=192.168.1.5 dst=203.0.113.10]" + unit
    langkah.append((3, "packet", unit))

    unit = "[MAC src=AA:BB dst=CC:DD]" + unit + "[FCS]"
    langkah.append((2, "frame", unit))

    langkah.append((1, "bit", "01001000 01100001 ... (sinyal)"))
    return langkah

print("")
print("--- TURUN: pengirim menambah header ---")
for no, pdu, isi in enkapsulasi("Halo"):
    potong = isi if len(isi) <= 62 else isi[:59] + "..."
    print("  L" + str(no) + " " + pdu.ljust(8) + potong)


# ============================================
# Alamat mana yang berubah di tiap lompatan?
# ============================================
print("")
print("--- perjalanan paket: 3 lompatan ---")
JALUR = [
    ("laptop -> router rumah",  "AA:BB", "11:22"),
    ("router rumah -> router ISP", "11:22", "33:44"),
    ("router ISP -> server",     "33:44", "CC:DD"),
]
print("  IP tujuan TETAP 203.0.113.10 sepanjang perjalanan")
print("")
for lompatan, mac_asal, mac_tujuan in JALUR:
    print("  " + lompatan.ljust(28) +
          "MAC " + mac_asal + " -> " + mac_tujuan)
print("")
print("  Alamat IP  = alamat rumah tujuan (tidak berubah)")
print("  Alamat MAC = kurir yang memegang paket SEKARANG")


# ============================================
# Melacak masalah dari lapisan bawah ke atas
# ============================================
print("")
print("--- melacak masalah secara berlapis ---")
GEJALA = [
    ("kabel tercabut / WiFi mati",        1, "periksa fisik"),
    ("perangkat tak terlihat di switch",  2, "periksa MAC & switch"),
    ("ping gagal ke IP lain",             3, "periksa IP, gateway, routing"),
    ("ping berhasil tapi port tertutup",  4, "periksa firewall & port"),
    ("port terbuka tapi halaman error",   7, "periksa aplikasi & server"),
]
for gejala, lapis, tindakan in GEJALA:
    print("  L" + str(lapis) + "  " + gejala.ljust(36) + tindakan)

print("")
print("  Inilah guna model berlapis di dunia nyata:")
print("  masalah dilacak dari bawah ke atas, satu lapis")
print("  pada satu waktu, bukan menebak-nebak.")`
  },

  output: `--- model OSI ---
  no  lapisan        isi                       PDU
  7   Application   HTTP, FTP, SMTP, DNS      data
  6   Presentation  enkripsi, kompresi        data
  5   Session       buka/tutup sesi           data
  4   Transport     TCP, UDP, port            segment
  3   Network       IP, routing, router       packet
  2   Data Link     MAC, switch, frame        frame
  1   Physical      kabel, sinyal, bit        bit

--- padanan di model TCP/IP ---
  Application       OSI 5, 6, 7
  Transport         OSI 4
  Internet          OSI 3
  Network Access    OSI 1, 2

--- TURUN: pengirim menambah header ---
  L7 data    Halo
  L4 segment [TCP src=54321 dst=80]Halo
  L3 packet  [IP src=192.168.1.5 dst=203.0.113.10][TCP src=54321 dst=80]...
  L2 frame   [MAC src=AA:BB dst=CC:DD][IP src=192.168.1.5 dst=103.23.20....
  L1 bit     01001000 01100001 ... (sinyal)

--- perjalanan paket: 3 lompatan ---
  IP tujuan TETAP 203.0.113.10 sepanjang perjalanan

  laptop -> router rumah        MAC AA:BB -> 11:22
  router rumah -> router ISP    MAC 11:22 -> 33:44
  router ISP -> server          MAC 33:44 -> CC:DD

  Alamat IP  = alamat rumah tujuan (tidak berubah)
  Alamat MAC = kurir yang memegang paket SEKARANG

--- melacak masalah secara berlapis ---
  L1  kabel tercabut / WiFi mati          periksa fisik
  L2  perangkat tak terlihat di switch    periksa MAC & switch
  L3  ping gagal ke IP lain               periksa IP, gateway, routing
  L4  ping berhasil tapi port tertutup    periksa firewall & port
  L7  port terbuka tapi halaman error     periksa aplikasi & server

  Inilah guna model berlapis di dunia nyata:
  masalah dilacak dari bawah ke atas, satu lapis
  pada satu waktu, bukan menebak-nebak.`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Setelah router di-reset tanpa konfigurasi bawaan, daftar tetangga di Winbox menampilkan router dengan alamat IP **0.0.0.0**. Kami tetap bisa masuk karena Winbox tersambung lewat **alamat MAC** (lapisan 2), terlihat dari judul jendela yang berisi MAC router, bukan IP-nya.

Fakta yang sama punya akibat keamanan. Pada Pertemuan 6 kami memblokir Winbox dengan aturan firewall \`chain=input protocol=tcp dst-port=8291 action=drop\`. Aturan itu bekerja di lapisan 3 dan 4, jadi hanya menghentikan Winbox yang tersambung lewat IP. Koneksi lewat MAC tidak pernah melewati firewall IP. Untuk menutupnya juga, layanan MAC-Winbox harus dibatasi di \`/tool mac-server mac-winbox\`.

Pelajaran lapisan kedua datang dari screenshot uji blokir HTTP. Browser klien menampilkan **ERR_NAME_NOT_RESOLVED**, artinya nama situs gagal diterjemahkan oleh DNS. Kegagalan itu terjadi **sebelum** ada satu pun paket ke port 80. Aturan yang men-drop TCP port 80 biasanya membuat browser menunggu sampai **timeout**. Bukti bahwa aturan HTTP benar-benar bekerja justru ada di log router (lihat topik analisis paket).`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira alamat IP berubah di setiap lompatan seperti alamat MAC.',
      kenapa: 'Alamat IP menyatakan tujuan akhir dan tetap sama sepanjang perjalanan, sedangkan alamat MAC diganti di setiap lompatan karena hanya menyatakan perangkat berikutnya. Menukarnya membuat penjelasan routing jadi tidak masuk akal, sebab router tidak akan tahu ke mana paket harus dikirim kalau tujuan akhirnya ikut berubah.',
      benar: 'Ingat perumpamaannya: IP adalah alamat rumah tujuan, MAC adalah kurir yang memegang paket sekarang. Yang pertama tetap, yang kedua berganti tiap lompatan.'
    },
    {
      salah: 'Menyebut model OSI sebagai yang dipakai internet.',
      kenapa: 'Yang benar-benar dipakai adalah TCP/IP dengan empat lapisan. OSI adalah model acuan teoretis yang dirancang lebih dulu lalu dicari penerapannya, sementara TCP/IP tumbuh dari penerapan lalu dirumuskan. OSI tetap berguna sebagai bahasa bersama, tetapi bukan yang berjalan di jaringan.',
      benar: 'Sebutkan OSI sebagai model acuan dan TCP/IP sebagai yang diterapkan, lalu jelaskan padanan lapisannya.'
    },
    {
      salah: 'Menukar nama PDU antar lapisan, misalnya menyebut paket untuk lapisan Data Link.',
      kenapa: 'Nama PDU menandakan lapisan tempat unit itu berada, dan sering ditanyakan langsung di ujian. Lapisan Data Link memakai frame, Network memakai packet, Transport memakai segment. Menukarnya membuat pembahasan enkapsulasi jadi kacau.',
      benar: 'Hafalkan dari bawah: bit, frame, packet, segment, lalu data untuk tiga lapisan teratas.'
    },
    {
      salah: 'Menganggap switch dan router mengerjakan hal yang sama.',
      kenapa: 'Switch bekerja di lapisan 2 memakai alamat MAC dan hanya meneruskan dalam satu jaringan lokal, sedangkan router bekerja di lapisan 3 memakai alamat IP dan menghubungkan antarjaringan. Menyamakannya membuat orang bingung kenapa perangkat di jaringan berbeda tidak bisa saling terhubung lewat switch saja.',
      benar: 'Ingat lapisannya: switch di lapisan 2 untuk dalam jaringan, router di lapisan 3 untuk antarjaringan.'
    }
  ],

  analogi: `Bayangkan mengirim surat ke luar kota.

**Lapisan 7** adalah **kamu menulis suratnya** — isi pesannya, dalam bahasa yang dimengerti penerima.

**Lapisan 4** adalah **memberi nomor urut** kalau suratnya lebih dari satu lembar, dan meminta balasan supaya tahu semuanya sampai. Itulah TCP.

**Lapisan 3** adalah **menulis alamat tujuan lengkap** di amplop. Alamat ini **tidak pernah berubah** sepanjang perjalanan.

**Lapisan 2** adalah **menyerahkan ke kurir yang sekarang**. Dan di sinilah bedanya: kurir berganti berkali-kali. Dari rumahmu ke kantor pos kecamatan, lalu ke sortir kota, lalu ke kota tujuan. **Tiap serah terima adalah kurir baru** — tetapi alamat di amplop tetap sama.

**Lapisan 1** adalah **kendaraannya** — motor, truk, pesawat.

Sekarang **kenapa berlapis itu berguna**: kantor pos bisa **mengganti seluruh armada** dari motor ke drone, dan **kamu tidak perlu mengubah cara menulis surat sama sekali**. Sebaliknya, kamu boleh menulis surat dalam bahasa apa pun, dan kurirnya tidak perlu bisa membacanya.

Itulah kenapa berpindah dari kabel ke WiFi tidak menuntut aplikasimu ditulis ulang.

Dan **enkapsulasi** adalah **amplop di dalam amplop**. Suratmu dimasukkan amplop bernomor, amplop itu dimasukkan amplop beralamat, amplop itu dimasukkan kantong kurir. Di ujung sana, dibuka satu per satu dari luar ke dalam — dan tiap petugas **hanya membuka lapisan yang menjadi urusannya**, lalu meneruskan sisanya.`,

  latihan: [
    'Sebutkan tujuh lapisan OSI dari bawah ke atas beserta satu contoh protokol atau perangkat untuk masing-masing.',
    'Jelaskan padanan antara empat lapisan TCP/IP dan tujuh lapisan OSI, lalu jelaskan kenapa TCP/IP yang benar-benar dipakai.',
    'Jelaskan proses enkapsulasi dari data sampai bit, sebutkan nama PDU di tiap lapisan.',
    'Jelaskan kenapa alamat IP tetap sama sepanjang perjalanan sementara alamat MAC berganti tiap lompatan. Gunakan gambaran pengiriman surat.',
    'Sebuah komputer bisa ping ke gateway tetapi tidak bisa membuka situs web. Tentukan lapisan mana yang kemungkinan bermasalah dan urutan pemeriksaannya.',
    'Jelaskan perbedaan switch dan router beserta lapisan tempat masing-masing bekerja.'
  ],
  kunci: [
    {
      petunjuk: 'Hafalannya dari bawah: P, D, N, T, S, P, A.',
      jawab: `1. **Physical**: kabel UTP, serat optik, hub
2. **Data Link**: Ethernet, alamat MAC, switch
3. **Network**: IP, ICMP, router
4. **Transport**: TCP, UDP
5. **Session**: membuka dan menutup sesi, misalnya NetBIOS atau RPC
6. **Presentation**: penyandian karakter, kompresi, enkripsi
7. **Application**: HTTP, DNS, SMTP

TLS sering ditaruh di lapisan 6, tetapi penempatannya tidak pernah pas. Di TCP/IP ia berada di antara Transport dan Application.`
    },
    {
      petunjuk: 'Lapisan mana yang digabung di atas, dan mana yang digabung di bawah?',
      jawab: `| TCP/IP | OSI |
|---|---|
| Application | 5, 6, 7 |
| Transport | 4 |
| Internet | 3 |
| Network Access | 1, 2 |

TCP/IP yang dipakai karena protokolnya sudah **berjalan** dan tersedia bebas ketika OSI masih dirumuskan. Ia juga lebih sederhana: aplikasi mengurus sendiri sesi dan bentuk datanya. OSI bertahan sebagai bahasa bersama, misalnya saat orang menyebut "switch layer 2".`
    },
    {
      petunjuk: 'Setiap lapisan membungkus apa yang diterimanya dari atas.',
      jawab: `1. **Application**: aplikasi membuat **data**, misalnya permintaan HTTP.
2. **Transport**: ditambah port asal dan tujuan, menjadi **segment** (di UDP disebut datagram).
3. **Network**: ditambah alamat IP asal dan tujuan, menjadi **packet**.
4. **Data Link**: ditambah alamat MAC di depan dan FCS di belakang, menjadi **frame**.
5. **Physical**: dikirim sebagai **bit**.

Penerima membukanya dengan urutan terbalik. Router hanya membuka sampai lapisan 3, lalu membungkusnya lagi dengan frame yang baru.`
    },
    {
      petunjuk: 'Di surat, siapa yang tertulis di amplop, dan siapa yang sedang memegang amplopnya?',
      jawab: `Amplopnya bertuliskan alamat rumah tujuan di kota lain. Tulisan itu tidak diubah dari awal sampai akhir. Itulah **alamat IP**.

Yang berganti adalah **kurirnya**: dari rumahmu ke kantor pos, lalu ke truk, lalu ke kantor pos tujuan. Setiap serah terima hanya perlu tahu orang berikutnya. Itulah **alamat MAC**, yang hanya berlaku di satu jaringan lokal. Setiap router melepas frame lama dan membuat frame baru.

Pengecualiannya NAT. Router rumah mengganti alamat IP asal yang privat dengan alamat publiknya. Alamat tujuannya tetap.`
    },
    {
      petunjuk: 'Ping ke gateway yang berhasil sudah membuktikan lapisan 1 sampai 3 di jaringan lokal.',
      jawab: `Lapisan 1 dan 2 sehat, dan lapisan 3 sehat **sampai gateway**. Yang diperiksa berikutnya, berurutan:

1. \`ping 8.8.8.8\`. Gagal: rute, NAT, atau sambungan ISP-nya yang bermasalah (**lapisan 3**).
2. \`nslookup example.com\`. Gagal: DNS (**lapisan 7**). Ini penyebab yang paling sering.
3. \`Test-NetConnection example.com -Port 443\`. Gagal: firewall atau port ditutup (**lapisan 4**).
4. \`curl -I https://example.com\`. Gagal: sertifikat, proxy, atau servernya sendiri (**lapisan 7**).
5. Kalau semuanya berhasil, masalahnya di peramban: ekstensi, proxy, atau cache.

Sebagian server sengaja tidak menjawab ping. Karena itu langkah 1 memakai alamat yang memang biasa menjawab.`
    },
    {
      petunjuk: 'Perangkat mana yang membaca MAC, dan mana yang membaca IP?',
      jawab: `| Hal | Switch | Router |
|---|---|---|
| Lapisan | 2 | 3 |
| Dasar keputusan | alamat MAC | alamat IP |
| Menghubungkan | perangkat di satu jaringan | jaringan yang berbeda |
| Siaran | diteruskan ke semua port | dihentikan |
| Tabelnya | diisi dengan mengamati pengirim | diisi manual atau oleh protokol |

"Router Wi-Fi" di rumah sebenarnya beberapa perangkat dalam satu kotak: router, switch, access point, dan sering juga modem.

Switch layer 3 bisa meneruskan paket antar-VLAN menurut alamat IP, jadi batasnya tidak selalu tegas.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-media-perangkat',
  judul: 'Media Fisik, Kapasitas & Perangkat Jaringan',
  kategori: 'jaringan-komputer',
  tag: [
    'UTP',
    'serat optik',
    'gigabit',
    'Nyquist',
    'Shannon',
    'dB',
    'hub',
    'switch',
    'bridge',
    'router',
    'repeater',
    'WAN',
    'LAN'
  ],
  ringkas: 'Kabel, serat, dan udara: berapa bit yang bisa lewat, sejauh apa, dan perangkat apa yang menyambungkannya.',
  fungsi: `**Semua lapisan di atasnya bergantung pada satu pertanyaan sederhana: apakah bitnya sampai?**

Terpakai di:

- **Praktikum Jaringan** — memasang konektor RJ45 dan memilih perangkat
- **Internet yang "seharusnya 1 Gbps"** — satu kabel atau satu port lama cukup untuk menurunkannya menjadi 100 Mbps
- **Merancang jaringan gedung** — kapan tembaga cukup, kapan harus serat optik
- **Membaca brosur dengan benar** — Mbps bukan MB per detik`,
  feynman: {
    inti: `Bayangkan jalan raya.

**Bandwidth** adalah lebar jalannya. **Kapasitas** adalah jumlah mobil yang bisa lewat tiap detik. Lebar jalan memengaruhi jumlah mobil, tetapi keduanya bukan hal yang sama.

Kamu bisa memadatkan mobilnya: lebih rapat, lebih banyak per lajur. Tetapi kalau jalannya berkabut (**derau**), mobil yang terlalu rapat akan bertabrakan. Jadi untuk setiap jalan dan setiap kabut ada batas tertinggi. Batas itulah rumus **Shannon**, dan tidak ada teknologi yang bisa melewatinya.

**Jarak** ikut menentukan. Makin jauh berteriak, makin lirih terdengar.`,
    istilah: [
      {
        awam: 'lebar jalan',
        teknis: 'bandwidth (Hz)'
      },
      {
        awam: 'mobil per detik',
        teknis: 'kapasitas (bps)'
      },
      {
        awam: 'kabut',
        teknis: 'derau (noise)'
      },
      {
        awam: 'makin jauh makin lirih',
        teknis: 'atenuasi'
      },
      {
        awam: 'pengeras di tengah jalan',
        teknis: 'repeater'
      },
      {
        awam: 'batas tertinggi yang tidak bisa dilewati',
        teknis: 'kapasitas Shannon'
      }
    ],
    uji: [
      'Kenapa menaikkan daya pancar dua kali tidak membuat kecepatan naik dua kali?',
      'Kenapa hub membuat semua orang berebut, sedangkan switch tidak?',
      'Berapa detik mengunduh 100 MB di jalur 100 Mbps, dalam keadaan ideal?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung batas kecepatan sebuah saluran, memilih media, dan menunjuk penyebab jaringan gigabit yang hanya berjalan 100 Mbps.',
    alat: [
      'Kalkulator atau Python 3',
      'Tang crimping, konektor RJ45, dan penguji kabel, kalau ada'
    ],
    langkah: [
      {
        judul: 'Hitung batas tanpa derau',
        isi: 'Nyquist: 2 × bandwidth × log₂ jumlah level.'
      },
      {
        judul: 'Hitung batas dengan derau',
        isi: 'Ubah dB menjadi perbandingan biasa dulu, baru masukkan ke rumus Shannon.'
      },
      {
        judul: 'Pasang kabel lurus',
        isi: 'Pakai urutan T568B di kedua ujung.'
      },
      {
        judul: 'Uji kabelnya',
        isi: 'Kedelapan jalurnya harus menyala berurutan. Gigabit butuh **keempat pasang**.'
      },
      {
        judul: 'Periksa kecepatan sambungan',
        isi: 'Windows: buka status adaptor, lihat Speed. Linux: `ethtool eth0`.'
      },
      {
        judul: 'Kalau hanya 100 Mbps',
        isi: 'Periksa kabelnya, konektornya, lalu port di kedua ujung.'
      }
    ],
    cek: [
      'Hitunganmu untuk saluran telepon sekitar 30 kbps',
      'Kamu bisa menyebut urutan warna T568B',
      'Kamu bisa menyebut lapisan OSI tempat tiap perangkat bekerja'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Media**

| Media | Kecepatan umum | Jarak | Catatan |
|---|---|---|---|
| UTP Cat5e | 1 Gbps | 100 m | paling umum di rumah dan kantor |
| UTP Cat6 | 1 Gbps, 10 Gbps sampai sekitar 55 m | 100 m | lebih tahan gangguan antarpasang |
| UTP Cat6A | 10 Gbps | 100 m | lebih tebal |
| Serat multimode | 1 sampai 100 Gbps | ratusan meter | di dalam gedung atau pusat data |
| Serat singlemode | sampai ratusan Gbps per panjang gelombang | puluhan km | antarkota, kabel laut |
| Udara | bergantung standar dan jarak | bervariasi | dipakai bersama, mudah terganggu |

Serat optik membawa **cahaya**, jadi tidak terganggu listrik dan petir, dan sulit disadap tanpa ketahuan.

**Dua batas kecepatan**

- **Nyquist**, tanpa derau: C = 2 × B × log₂ M. M adalah jumlah level sinyal.
- **Shannon**, dengan derau: C = B × log₂(1 + S/N). S/N di sini perbandingan biasa, **bukan** dB.

Mengubah dB: S/N = 10^(dB / 10). Jadi 30 dB berarti 1.000 kali.

**Contoh.** Saluran telepon 3.100 Hz dengan S/N 30 dB: 3.100 × log₂ 1.001 ≈ **30.898 bps**. Menambah level sinyal tidak akan melewati angka itu.

**Decibel**

| Perubahan | Artinya |
|---|---|
| +3 dB | sekitar 2 kali |
| +10 dB | 10 kali |
| −3 dB | tinggal separuh |
| −20 dB | tinggal seperseratus |

dB bisa **dijumlahkan** di sepanjang jalur. Itulah kegunaannya.

**Gigabit Ethernet**

| Standar | Media | Cara |
|---|---|---|
| 100BASE-TX | 2 pasang UTP | satu pasang tiap arah |
| 1000BASE-T | **4 pasang** UTP | 250 Mbps per pasang, dua arah sekaligus |
| 1000BASE-SX, LX | serat optik | cahaya, 8 bit dikirim sebagai 10 bit |
| 10GBASE-T | 4 pasang Cat6A | – |

Karena 1000BASE-T butuh keempat pasangnya, satu kabel putus membuat sambungan turun ke 100 Mbps, atau gagal sama sekali. Tidak ada pesan galat yang muncul.

**Urutan T568B**: putih oranye, oranye, putih hijau, biru, putih biru, hijau, putih cokelat, cokelat. T568A menukar pasangan oranye dan hijau. Kedua ujung harus memakai urutan yang sama. Kabel silang hampir tidak diperlukan lagi karena perangkat modern menukar sendiri (Auto MDI-X).

**Perangkat**

| Perangkat | Lapisan | Yang dilakukan |
|---|---|---|
| Repeater | 1 | memperkuat ulang sinyal |
| Hub | 1 | menyalin ke semua port, sudah ditinggalkan |
| Bridge | 2 | menyambung dua segmen, menyaring menurut MAC |
| Switch | 2 | bridge dengan banyak port |
| Access point | 2 | jembatan antara Wi-Fi dan kabel |
| Router | 3 | menyambung jaringan yang berbeda |
| Modem, ONT | 1 dan 2 | mengubah sinyal ke jenis lain, misalnya cahaya ke listrik |

**Bagaimana switch belajar**

1. Frame datang. Switch mencatat: MAC pengirim ini ada di port itu.
2. Kalau tujuannya sudah tercatat, frame dikirim ke satu port saja.
3. Kalau belum, dikirim ke semua port kecuali asalnya (*flooding*).

Dua switch yang tersambung dengan dua kabel membuat lingkaran, dan siaran berputar tanpa henti. **Spanning Tree Protocol** mematikan salah satu jalurnya, lalu menghidupkannya lagi kalau jalur utama putus.

**LAN, MAN, WAN**

| Jenis | Luas | Contoh |
|---|---|---|
| LAN | satu gedung | Ethernet, Wi-Fi |
| MAN | satu kota | jaringan serat penyedia internet |
| WAN | antarkota, antarnegara | jalur sewa, MPLS, internet |`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def unduh(ukuran_MB, kecepatan_Mbps):
    return ukuran_MB * 8 / kecepatan_Mbps

print("100 MB di 100 Mbps:", unduh(100, 100), "detik")
print("100 MB di 1 Gbps  :", unduh(100, 1000), "detik")

efisien = 1460 / 1538        # isi TCP dibanding ruang yang dipakai di kabel
print(f"batas nyata di 1 Gbps: {1000 * efisien / 8:.1f} MB per detik")`,
      penjelasan: `**b** kecil berarti bit, **B** besar berarti byte. Kecepatan jaringan ditulis dalam bit, ukuran berkas dalam byte, dan selisihnya 8 kali.

Angka 1.538 adalah ruang yang dipakai satu frame penuh di kabel: 1.500 byte isi, 18 byte kepala dan CRC, 8 byte pembuka, dan jeda setara 12 byte. Dari isi 1.500 itu, 40 byte dipakai kepala IP dan TCP. Jadi pindahan berkas di jaringan gigabit yang sehat mentok di sekitar 118 MB per detik, bukan 125.`
    },
    {
      bahasa: 'python',
      kode: `def switch(frame, jumlah_port=4):
    tabel = {}
    for port, asal, tujuan in frame:
        tabel[asal] = port
        if tujuan in tabel:
            ke = [tabel[tujuan]]
        else:
            ke = [p for p in range(1, jumlah_port + 1) if p != port]
        print(f"{asal} -> {tujuan}: masuk port {port}, keluar port {ke}")

switch([(1, "A", "B"), (2, "B", "A"), (1, "A", "B")])`,
      penjelasan: `Frame pertama disiarkan ke tiga port karena switch belum tahu letak B. Begitu B membalas, letaknya tercatat, dan frame ketiga hanya keluar dari satu port.

Tabel ini isinya **pengirim**, bukan tujuan. Switch belajar dari alamat asal, karena hanya itulah yang pasti: frame dari A memang baru saja datang dari port 1.`
    }
  ],
  kode: {
    python: String.raw`from math import log2

def nyquist(hz, level): return 2 * hz * log2(level)
def shannon(hz, db):    return hz * log2(1 + 10 ** (db / 10))
def rapi(bps):
    for batas, nama in ((1e9, "Gbps"), (1e6, "Mbps"), (1e3, "kbps")):
        if bps >= batas: return f"{bps / batas:.2f} {nama}"
    return f"{bps:.0f} bps"

print("Batas Shannon")
for nama, hz, db in (("Saluran telepon", 3100, 30), ("Wi-Fi 20 MHz, dekat", 20e6, 35),
                     ("Wi-Fi 20 MHz, jauh", 20e6, 10), ("Wi-Fi 80 MHz, dekat", 80e6, 35)):
    print(f"  {nama:<22}{db:>3} dB  {rapi(shannon(hz, db)):>12}")

print("\nMenambah level di saluran telepon")
for m in (2, 16, 64, 1024):
    n, s = nyquist(3100, m), shannon(3100, 30)
    print(f"  {m:>5} level: Nyquist {rapi(n):>11}  {'boleh' if n <= s else 'melewati Shannon, pasti banyak galat'}")

print("\nDaya digandakan, kecepatan bertambah berapa?")
for db in (0, 10, 20, 30):
    awal, naik = shannon(1, db), shannon(1, db + 10 * 0.30103)
    print(f"  S/N {db:>2} dB: naik {naik / awal - 1:.0%}")

print("\nAnggaran daya serat optik 20 km (dBm dan dB dijumlahkan)")
kirim, peka = -3.0, -23.0
rugi = {"serat 20 km x 0,35 dB": 7.0, "4 konektor x 0,5 dB": 2.0, "3 sambungan x 0,1 dB": 0.3}
terima = kirim - sum(rugi.values())
for k, v in rugi.items(): print(f"  - {k:<24}{v:>5.1f}")
print(f"  diterima {terima:.1f} dBm, batas {peka} dBm, sisa {terima - peka:.1f} dB")`
  },
  output: `Batas Shannon
  Saluran telepon        30 dB    30.90 kbps
  Wi-Fi 20 MHz, dekat    35 dB   232.54 Mbps
  Wi-Fi 20 MHz, jauh     10 dB    69.19 Mbps
  Wi-Fi 80 MHz, dekat    35 dB   930.18 Mbps

Menambah level di saluran telepon
      2 level: Nyquist   6.20 kbps  boleh
     16 level: Nyquist  24.80 kbps  boleh
     64 level: Nyquist  37.20 kbps  melewati Shannon, pasti banyak galat
   1024 level: Nyquist  62.00 kbps  melewati Shannon, pasti banyak galat

Daya digandakan, kecepatan bertambah berapa?
  S/N  0 dB: naik 58%
  S/N 10 dB: naik 27%
  S/N 20 dB: naik 15%
  S/N 30 dB: naik 10%

Anggaran daya serat optik 20 km (dBm dan dB dijumlahkan)
  - serat 20 km x 0,35 dB     7.0
  - 4 konektor x 0,5 dB       2.0
  - 3 sambungan x 0,1 dB      0.3
  diterima -12.3 dBm, batas -23.0 dBm, sisa 10.7 dB`,
  proyek: [
    {
      nama: 'Frame Wi-Fi yang menyamar menjadi Ethernet (tugas Wireshark)',
      isi: `Di tugas Wireshark, kartu jaringan di laptopku adalah Wi-Fi, tetapi Wireshark menampilkan **Ethernet II**. Aku menuliskannya apa adanya.

Frame Wi-Fi yang sebenarnya berbeda: ia punya tiga atau empat alamat MAC, karena access point ikut disebut. Driver Wi-Fi mengubahnya menjadi bentuk Ethernet sebelum diserahkan ke sistem operasi, supaya program lain tidak perlu tahu medianya. Itu contoh nyata pembagian lapisan: di atas driver, kabel dan udara terlihat sama. Untuk melihat frame Wi-Fi yang asli, kartunya harus masuk ke *monitor mode*.`
    },
    {
      nama: 'Daya dua kali, kecepatan tidak (percobaan untuk catatan ini)',
      isi: `Aku menghitung apa yang terjadi kalau daya sinyal digandakan. Pada S/N 0 dB, batas Shannon naik **58 persen**. Pada 30 dB hanya naik **10 persen**.

Itulah kenapa router dengan antena lebih besar tidak membuat laptop di meja yang sama menjadi lebih cepat, tetapi terasa menolong di kamar yang jauh. Kalau sinyalnya sudah bagus, yang menambah kecepatan adalah **lebar kanal**.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memasukkan dB langsung ke rumus Shannon.',
      kenapa: '30 dB berarti 1.000 kali, bukan 30 kali. Hasilnya jauh terlalu kecil.',
      benar: 'Ubah dulu: S/N = 10^(dB / 10).'
    },
    {
      salah: 'Mengira 100 Mbps berarti 100 MB per detik.',
      kenapa: 'Satu byte berisi 8 bit, jadi paling banyak 12,5 MB per detik.',
      benar: 'Bagi 8, lalu kurangi sedikit untuk kepala paket.'
    },
    {
      salah: 'Menyambung dua switch dengan dua kabel supaya lebih cepat.',
      kenapa: 'Terbentuk lingkaran dan siaran berputar terus. Tanpa STP, seluruh jaringan bisa lumpuh.',
      benar: 'Pakai link aggregation (LACP) yang diatur di kedua switch.'
    },
    {
      salah: 'Memasang kabel gigabit dengan hanya empat jalur.',
      kenapa: '1000BASE-T butuh delapan jalur, jadi sambungannya turun ke 100 Mbps.',
      benar: 'Pasang kedelapan jalur dan uji semuanya.'
    }
  ],
  analogi: `Menyiram kebun. Bandwidth adalah lebar selang, daya adalah tekanan airnya, dan derau adalah kebocoran di sepanjang selang.

Menaikkan tekanan menolong sampai titik tertentu, lalu hampir tidak terasa lagi. Mengganti dengan selang yang lebih lebar langsung menambah alirannya. Selang yang sangat panjang butuh pompa di tengah, dan itulah repeater.`,
  latihan: [
    'Sebuah saluran punya bandwidth 4 MHz dan S/N 20 dB. Hitung batas Shannon-nya. Berapa level sinyal yang dibutuhkan menurut Nyquist untuk mencapainya?',
    'Sinyal 200 mW melewati kabel dengan rugi 13 dB. Berapa mW yang diterima? Kerjakan tanpa kalkulator.',
    'Komputer dan switch sama-sama mendukung 1 Gbps, tetapi sambungannya 100 Mbps. Tulis urutan pemeriksaanmu.',
    'Pilih medianya: antargedung berjarak 400 m, kamera di langit-langit, laptop tamu, ruang server dengan 10 Gbps. Beri alasan.',
    'Empat komputer tersambung ke hub 100 Mbps, empat lainnya ke switch 100 Mbps. Bandingkan kecepatan maksimum kalau dua pasang komputer saling mengirim bersamaan.'
  ],
  kunci: [
    {
      petunjuk: '20 dB berarti 100 kali. Setelah mendapat kapasitasnya, balik rumus Nyquist untuk mencari M.',
      jawab: `S/N = 10² = 100. Shannon: 4.000.000 × log₂ 101 ≈ **26,6 Mbps**.

Nyquist: 26,6 = 2 × 4 × log₂ M, jadi log₂ M ≈ 3,33 dan M ≈ **10 level**.

Jumlah level biasanya pangkat dua, jadi secara praktis dipakai **8 level** dengan 24 Mbps. Memilih 16 level akan melewati batas Shannon.`
    },
    {
      petunjuk: 'Pecah 13 dB menjadi 10 dB dan 3 dB.',
      jawab: 'Rugi 10 dB berarti tinggal sepersepuluh: 200 menjadi 20 mW. Rugi 3 dB lagi berarti tinggal separuh: 20 menjadi **10 mW**.'
    },
    {
      petunjuk: 'Mulai dari yang paling sering dan paling mudah diganti.',
      jawab: `1. **Kabelnya**. Tukar dengan kabel yang sudah terbukti gigabit. Ini penyebab paling umum.
2. **Konektornya**. Uji kedelapan jalurnya. Satu jalur putus sudah cukup.
3. **Port**. Pindah ke port lain di switch.
4. **Pengaturan kecepatan** di kedua ujung. Pastikan otomatis, jangan dipaksa 100 Mbps.
5. **Perangkat di tengah**: colokan dinding, dock USB, atau switch kecil lama yang hanya 100 Mbps.
6. **Driver** kartu jaringan.

Ubah satu hal setiap kali, lalu lihat lagi kecepatan sambungannya.`
    },
    {
      petunjuk: 'Perhatikan jarak, gangguan, dan apakah perangkatnya berpindah.',
      jawab: `- **Antargedung 400 m**: **serat optik**. UTP hanya sampai 100 m, dan serat tidak menghantarkan petir antargedung.
- **Kamera di langit-langit**: **UTP Cat5e atau Cat6 dengan PoE**, karena data dan listriknya lewat satu kabel.
- **Laptop tamu**: **Wi-Fi**, di jaringan yang terpisah dari jaringan kantor.
- **Ruang server 10 Gbps**: kabel tembaga pendek khusus (DAC) atau **serat multimode**. Cat6A juga bisa.`
    },
    {
      petunjuk: 'Hub hanya punya satu jalur bersama. Berapa yang dimiliki switch?',
      jawab: `**Hub**: satu wilayah tabrakan, setengah dupleks. Semua berbagi **100 Mbps**, jadi tiap pasangan paling banyak sekitar 50 Mbps, dan masih berkurang karena tabrakan.

**Switch**: tiap port punya jalurnya sendiri. Tiap pasangan mendapat 100 Mbps penuh, totalnya **200 Mbps**. Karena dupleks penuh, arah sebaliknya juga bisa 100 Mbps pada saat yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-data-link',
  judul: 'Kendali Data Link: Framing, CRC & ARQ',
  kategori: 'jaringan-komputer',
  tag: [
    'data link',
    'framing',
    'bit stuffing',
    'CRC',
    'checksum',
    'flow control',
    'stop-and-wait',
    'sliding window',
    'go-back-N',
    'selective repeat',
    'ARQ'
  ],
  ringkas: 'Cara dua perangkat yang bersebelahan mengirim data dengan utuh: di mana mulainya, rusak atau tidak, dan kapan diulang.',
  fungsi: `**Kabel hanya membawa bit. Lapisan inilah yang membuatnya menjadi pesan yang bisa dipercaya.**

Terpakai di:

- **Ethernet dan Wi-Fi** — setiap frame punya alamat, batas, dan kode pemeriksa
- **TCP** — jendela geser dan pengiriman ulangnya memakai gagasan yang sama di lapisan lain
- **Komunikasi serial** — menyambungkan mikrokontroler ke laptop butuh framing buatan sendiri
- **Ujian Jaringan Komputer** — hitungan CRC dan efisiensi stop-and-wait hampir selalu keluar`,
  feynman: {
    inti: `Kamu mendiktekan nomor rekening lewat telepon yang berisik.

**Framing**: "mulai ya... selesai." Supaya temanmu tahu mana awal dan akhirnya.

**Pemeriksaan galat**: "jumlah semua angkanya 47." Temanmu menghitung sendiri. Kalau tidak cocok, ada yang salah dengar.

**Kendali aliran**: "pelan-pelan, aku masih menulis." Pengirim yang cepat harus menyesuaikan dengan penerima yang lambat.

**ARQ**: "ulangi yang tadi." Kalau setelah tiap angka kamu menunggu kata "oke", prosesnya aman tetapi lambat. Lebih cepat kalau kamu menyebut beberapa angka sekaligus, lalu temanmu berkata mana yang harus diulang.`,
    istilah: [
      {
        awam: '"mulai" dan "selesai"',
        teknis: 'framing'
      },
      {
        awam: '"jumlah semua angkanya 47"',
        teknis: 'checksum atau CRC'
      },
      {
        awam: '"pelan-pelan"',
        teknis: 'flow control'
      },
      {
        awam: '"ulangi yang tadi"',
        teknis: 'ARQ (automatic repeat request)'
      },
      {
        awam: 'menunggu "oke" tiap angka',
        teknis: 'stop-and-wait'
      },
      {
        awam: 'menyebut beberapa angka sekaligus',
        teknis: 'sliding window'
      }
    ],
    uji: [
      'Kenapa pola penanda frame tidak boleh muncul di dalam data?',
      'Apa bedanya mendeteksi galat dengan memperbaiki galat?',
      'Kenapa stop-and-wait sangat boros di jalur satelit?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung CRC dengan tangan, melakukan bit stuffing, dan menghitung efisiensi protokol pengiriman.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Lakukan bit stuffing',
        isi: 'Penandanya 01111110. Setiap ada lima angka 1 berturut-turut di data, sisipkan 0.'
      },
      {
        judul: 'Hitung CRC dengan tangan',
        isi: 'Data 1101, pembangkit 1011. Tambahkan tiga nol, lalu bagi dengan XOR.'
      },
      {
        judul: 'Periksa di sisi penerima',
        isi: 'Bagi seluruh kiriman dengan pembangkit yang sama. Sisanya harus nol.'
      },
      {
        judul: 'Rusak satu bit',
        isi: 'Balik satu bit, lalu bagi lagi. Sisanya tidak lagi nol.'
      },
      {
        judul: 'Hitung efisiensi stop-and-wait',
        isi: 'Waktu mengirim satu frame dibagi waktu satu putaran lengkap.'
      },
      {
        judul: 'Bandingkan Go-Back-N dan Selective Repeat',
        isi: 'Jalankan contoh kodenya, lalu ubah peluang hilangnya.'
      }
    ],
    cek: [
      'CRC untuk 1101 dengan pembangkit 1011 adalah 001',
      'Kiriman utuh bersisa nol, kiriman rusak tidak',
      'Kamu bisa menjelaskan kenapa jendela yang besar menaikkan efisiensi'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Empat tugas lapisan data link**

- **Framing**: menandai awal dan akhir
- **Kendali galat**: menemukan kerusakan, lalu meminta ulang
- **Kendali aliran**: menyesuaikan kecepatan dengan penerima
- **Kendali akses**: siapa yang boleh memakai media bersama. Ini bagian MAC, contohnya CSMA/CD dan CSMA/CA

**Cara menandai frame**

| Cara | Penjelasan | Contoh |
|---|---|---|
| Menyebut panjangnya | kepala frame berisi jumlah byte, tetapi satu angka yang rusak mengacaukan semuanya | protokol serial sederhana |
| Byte stuffing | penanda di dalam data didahului tanda khusus | PPP |
| Bit stuffing | sisipkan 0 setelah lima angka 1 | HDLC |
| Pola fisik | pola awal dan jeda di kabel | Ethernet |

**Menemukan galat**

| Cara | Menemukan | Dipakai di |
|---|---|---|
| Paritas | jumlah bit salah yang ganjil | memori, serial |
| Checksum | sebagian besar kesalahan acak | IP, TCP, UDP |
| CRC | semua galat beruntun yang tidak lebih panjang dari CRC-nya | Ethernet, Wi-Fi, ZIP |

CRC **menemukan** kerusakan, tidak memperbaikinya. Memperbaiki tanpa mengirim ulang disebut FEC, contohnya kode Hamming. FEC dipakai saat mengirim ulang terlalu mahal, misalnya siaran dan satelit.

CRC juga bukan pengaman. Orang yang sengaja mengubah data bisa menghitung ulang CRC-nya. Untuk itu diperlukan MAC atau tanda tangan digital.

**Menghitung CRC.** Data 1101, pembangkit 1011 (derajat 3).

1. Tambahkan tiga nol: 1101000.
2. Bagi dengan 1011, memakai XOR sebagai pengurangan.
3. Sisanya **001**. Yang dikirim 1101001.

**Tiga protokol ARQ**

| Protokol | Jendela kirim | Jendela terima | Kalau satu frame hilang |
|---|---|---|---|
| Stop-and-wait | 1 | 1 | ulangi frame itu |
| Go-Back-N | N | 1 | ulangi frame itu **dan semua sesudahnya** |
| Selective Repeat | N | N | ulangi **hanya** frame itu |

**Batas nomor urut** dengan k bit:

- Go-Back-N: jendela paling besar 2ᵏ − 1
- Selective Repeat: paling besar 2ᵏ⁻¹

Kalau dilanggar, penerima tidak bisa membedakan frame baru dari frame lama yang dikirim ulang.

**Efisiensi tanpa galat.** a = waktu rambat / waktu mengirim satu frame.

- Stop-and-wait: 1 / (1 + 2a)
- Jendela N: N / (1 + 2a), paling besar 1

**Contoh.** Frame 1.500 byte, jalur 1 Gbps, bolak-balik 30 ms. Mengirim satu frame hanya 0,012 ms. Efisiensi stop-and-wait: 0,012 / 30,012 = **0,04 persen**. Jalur 1 Gbps terasa seperti 0,4 Mbps. Supaya jalurnya penuh, dibutuhkan sekitar **2.501** frame yang boleh terbang bersamaan.

**Protokol data link**

- **HDLC**: dasar banyak protokol lain, memakai bit stuffing
- **PPP**: sambungan titik ke titik, misalnya PPPoE di internet rumahan
- **Ethernet**: menemukan galat dengan CRC, tetapi **tidak** meminta ulang. Frame yang rusak dibuang, dan TCP yang mengurusnya
- **Wi-Fi**: meminta ulang, karena udara jauh lebih sering merusak data

**Siapa yang boleh berbicara: ALOHA dan CSMA**

Kalau banyak perangkat memakai satu media, dua yang mengirim bersamaan akan saling merusak.

- **ALOHA murni**: kirim kapan saja, dan ulangi setelah waktu acak kalau bertabrakan. Paling baik hanya **18,4 persen** waktu yang terpakai dengan sukses
- **ALOHA berslot**: hanya boleh mulai di awal slot. Batasnya naik menjadi **36,8 persen**
- **CSMA**: dengarkan dulu, dan kirim kalau sepi
- **CSMA/CD**: berhenti begitu mendengar tabrakan. Dipakai Ethernet lama yang berbagi kabel
- **CSMA/CA**: berusaha menghindari tabrakan, karena di udara tabrakannya sulit didengar. Dipakai Wi-Fi

Ethernet dengan switch dan full duplex tidak mengalami tabrakan lagi, jadi CSMA/CD praktis tidak terpakai.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `TANDA = "01111110"

def sisip(bit):
    hasil, satu = "", 0
    for b in bit:
        hasil += b
        satu = satu + 1 if b == "1" else 0
        if satu == 5:
            hasil += "0"; satu = 0
    return hasil

def buang(bit):
    hasil, satu, lewati = "", 0, False
    for b in bit:
        if lewati:
            lewati = False; continue
        hasil += b
        satu = satu + 1 if b == "1" else 0
        if satu == 5:
            lewati, satu = True, 0
    return hasil

data = "0111111011111100"
kirim = sisip(data)
print("data  ", data)
print("kirim ", kirim, "| ada penanda di dalamnya:", TANDA in kirim)
print("kembali sama:", buang(kirim) == data)`,
      penjelasan: `Penanda frame punya **enam** angka 1 berturut-turut. Karena data tidak pernah boleh punya lebih dari lima, penandanya tidak mungkin muncul di tengah.

Pengirim menyisipkan 0 tanpa melihat bit berikutnya. Walaupun setelah lima angka 1 memang sudah ada 0, sisipannya tetap dilakukan. Dengan begitu penerima cukup punya satu aturan: setelah lima angka 1, buang satu bit.`
    },
    {
      bahasa: 'python',
      kode: `def bagi(bit, g):
    b = [int(x) for x in bit]
    for i in range(len(b) - len(g) + 1):
        if b[i]:
            for j, x in enumerate(g):
                b[i + j] ^= int(x)
    return "".join(map(str, b[-(len(g) - 1):]))

data, g = "1101", "1011"
crc = bagi(data + "000", g)
kirim = data + crc
rusak = kirim[:2] + ("1" if kirim[2] == "0" else "0") + kirim[3:]
print("CRC:", crc, "| dikirim:", kirim)
print("diterima utuh :", bagi(kirim, g))
print("diterima rusak:", bagi(rusak, g))`,
      penjelasan: `Pembagiannya memakai **XOR**, jadi tidak ada pinjam-meminjam. Setiap kali bit terdepan 1, pembangkitnya di-XOR-kan di sana.

Kenapa kiriman utuh bersisa nol? Sisa pembagiannya sudah ditambahkan ke belakang data. Dalam hitungan XOR, menambah dan mengurangi adalah hal yang sama, jadi sisanya saling menghapus.`
    }
  ],
  kode: {
    python: String.raw`import random, zlib

# 1. CRC-32 Ethernet, ditulis sendiri lalu dicocokkan dengan pustaka
def crc32(data):
    sisa = 0xFFFFFFFF
    for byte in data:
        sisa ^= byte
        for _ in range(8):
            sisa = (sisa >> 1) ^ 0xEDB88320 if sisa & 1 else sisa >> 1
    return sisa ^ 0xFFFFFFFF

pesan = b"halo jaringan"
print(f"CRC-32 buatan sendiri {crc32(pesan):08x}, zlib {zlib.crc32(pesan):08x}")
random.seed(3)
lolos = 0
for _ in range(20000):
    rusak = bytearray(pesan)
    for posisi in random.sample(range(len(pesan) * 8), random.randint(1, 6)):
        rusak[posisi // 8] ^= 1 << posisi % 8
    lolos += zlib.crc32(rusak) == zlib.crc32(pesan)
print("20.000 pesan dirusak, yang tidak ketahuan:", lolos)

# 2. Efisiensi tanpa galat
def efisiensi(frame_bit, bps, rtt, jendela):
    t = frame_bit / bps
    return min(1, jendela * t / (t + rtt))

print("\nFrame 1.500 byte, efisiensi menurut besar jendela")
print(f"{'jalur':<26}{'1':>9}{'100':>9}{'3000':>9}")
for nama, bps, rtt in (("LAN 100 Mbps, 0,2 ms", 1e8, 0.0002), ("Antarkota 1 Gbps, 30 ms", 1e9, 0.03),
                       ("Satelit 50 Mbps, 600 ms", 5e7, 0.6)):
    print(f"{nama:<26}" + "".join(f"{efisiensi(12000, bps, rtt, n):>9.2%}" for n in (1, 100, 3000)))

# 3. Berapa frame yang terkirim untuk mengantar 10.000 frame?
def kirim(jumlah, jendela, hilang, selektif, acak):
    terkirim, sampai, dasar = 0, set(), 0
    while dasar < jumlah:
        putus = False
        for n in range(dasar, min(dasar + jendela, jumlah)):
            if n in sampai: continue
            terkirim += 1
            if acak.random() < hilang: putus = True
            elif selektif or not putus: sampai.add(n)
        while dasar in sampai: dasar += 1
    return terkirim

print("\nFrame terkirim untuk 10.000 frame, jendela 16")
print("hilang   Go-Back-N   Selective Repeat")
for p in (0, 0.01, 0.05, 0.2):
    g = kirim(10000, 16, p, False, random.Random(1))
    s = kirim(10000, 16, p, True, random.Random(1))
    print(f"{p:>6.0%} {g:>11} {s:>18}")`
  },
  output: `CRC-32 buatan sendiri ee0fbf8f, zlib ee0fbf8f
20.000 pesan dirusak, yang tidak ketahuan: 0

Frame 1.500 byte, efisiensi menurut besar jendela
jalur                             1      100     3000
LAN 100 Mbps, 0,2 ms         37.50%  100.00%  100.00%
Antarkota 1 Gbps, 30 ms       0.04%    4.00%  100.00%
Satelit 50 Mbps, 600 ms       0.04%    4.00%  100.00%

Frame terkirim untuk 10.000 frame, jendela 16
hilang   Go-Back-N   Selective Repeat
    0%       10000              10000
    1%       11057              10112
    5%       14943              10573
   20%       41623              12574`,
  proyek: [
    {
      nama: '54 byte yang seharusnya tidak boleh sependek itu (tugas Wireshark)',
      isi: `Di tugas Wireshark aku membedah satu frame berukuran **54 byte**: 14 byte kepala Ethernet, 20 byte kepala IP, dan 20 byte kepala TCP. Aku menulis bahwa seluruh paketnya tertangkap.

Halaman ini menambah dua hal yang waktu itu tidak kusadari:

- Ethernet mensyaratkan frame minimal **64 byte** di kabel. Yang lebih pendek diberi pengisi. Paketku dikirim dari laptop sendiri, jadi Wireshark menangkapnya **sebelum** kartu jaringan menambahkan pengisi.
- CRC-nya (FCS, 4 byte) juga tidak terlihat. Kartu jaringan yang menghitung dan memeriksanya, dan biasanya tidak meneruskannya ke sistem operasi.

Jadi "54 bytes on wire" di Wireshark adalah apa yang dilihat sistem operasi, bukan apa yang benar-benar lewat.`
    },
    {
      nama: 'Go-Back-N di jalur yang buruk (percobaan untuk catatan ini)',
      isi: `Aku mengantar 10.000 frame dengan jendela 16 dan mengubah peluang hilangnya.

- Hilang **1 persen**: Go-Back-N mengirim 11.057 frame, Selective Repeat 10.112
- Hilang **20 persen**: Go-Back-N **41.623**, Selective Repeat **12.574**

Di jalur yang bersih, keduanya hampir sama, jadi Go-Back-N yang sederhana sudah cukup. Di jalur yang buruk, Go-Back-N menghabiskan sebagian besar tenaganya untuk mengirim ulang frame yang sebenarnya sudah sampai. Simulasi ini menganggap ACK tidak pernah hilang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira Ethernet mengirim ulang frame yang rusak.',
      kenapa: 'Ethernet hanya membuangnya, tanpa memberi tahu siapa pun.',
      benar: 'Pengiriman ulang dilakukan TCP, atau oleh Wi-Fi di lapisannya sendiri.'
    },
    {
      salah: 'Memakai CRC untuk memastikan data tidak diubah orang.',
      kenapa: 'CRC bisa dihitung siapa saja, termasuk oleh yang mengubah datanya.',
      benar: 'Pakai HMAC atau tanda tangan digital.'
    },
    {
      salah: 'Lupa menambahkan nol sebelum membagi saat menghitung CRC.',
      kenapa: 'Tempat untuk sisanya belum disediakan, jadi hasilnya salah.',
      benar: 'Tambahkan nol sebanyak derajat pembangkit, yaitu panjangnya dikurangi satu.'
    },
    {
      salah: 'Memakai jendela Selective Repeat sebesar 2ᵏ − 1.',
      kenapa: 'Kalau semua ACK hilang, penerima mengira frame lama yang diulang adalah frame baru.',
      benar: 'Paling besar setengah dari banyaknya nomor urut.'
    }
  ],
  analogi: `Mengirim buku per halaman lewat kurir.

**Stop-and-wait**: kirim satu halaman, tunggu kurir kembali membawa tanda terima, baru kirim halaman kedua. Kurirnya lebih lama di jalan daripada kamu menulis alamatnya.
**Go-Back-N**: kirim sepuluh kurir beriringan. Kalau halaman 4 hilang, penerima membuang halaman 5 sampai 10 karena urutannya terputus, dan semuanya dikirim ulang.
**Selective Repeat**: penerima menyimpan halaman 5 sampai 10 di meja, lalu hanya meminta halaman 4. Lebih hemat, tetapi mejanya harus cukup besar.`,
  latihan: [
    'Lakukan bit stuffing pada 011111111110. Lalu buang kembali sisipannya.',
    'Hitung CRC untuk data 101101 dengan pembangkit 1101. Tulis kiriman lengkapnya, lalu buktikan sisanya nol.',
    'Frame 1.000 byte dikirim lewat jalur 10 Mbps dengan waktu rambat satu arah 5 ms. Hitung efisiensi stop-and-wait, lalu jendela terkecil supaya jalurnya penuh.',
    'Nomor urut memakai 3 bit. Tunjukkan dengan contoh kenapa jendela Go-Back-N tidak boleh 8.',
    'Wi-Fi meminta ulang di lapisan data link, sedangkan Ethernet tidak. Jelaskan alasannya dari sisi media.'
  ],
  kunci: [
    {
      petunjuk: 'Datanya: satu 0, sepuluh 1, satu 0. Sisipkan setelah setiap lima angka 1.',
      jawab: `Data: 0 11111 11111 0

Setelah disisipi: 0 11111 **0** 11111 **0** 0, atau \`01111101111100\`.

Perhatikan sisipan kedua. Walaupun bit berikutnya memang 0, sisipannya tetap ada.

Membuangnya: setiap kali lima angka 1 lewat, buang satu bit sesudahnya. Hasilnya kembali 0 11111 11111 0.`
    },
    {
      petunjuk: 'Derajat pembangkitnya 3, jadi tambahkan tiga nol.',
      bahasa: 'python',
      kode: `def bagi(bit, g):
    b = list(map(int, bit))
    for i in range(len(b) - len(g) + 1):
        if b[i]:
            print("  " + "".join(map(str, b)) + "\\n  " + " " * i + g)
            for j, x in enumerate(g): b[i + j] ^= int(x)
    return "".join(map(str, b[1 - len(g):]))

data, g = "101101", "1101"
sisa = bagi(data + "000", g)
print("sisa", sisa, "-> kirim", data + sisa)
print("periksa:"); print("sisa", bagi(data + sisa, g))`,
      keluaran: `  101101000
  1101
  011001000
   1101
  000011000
      1101
sisa 010 -> kirim 101101010
periksa:
  101101010
  1101
  011001010
   1101
  000011010
      1101
sisa 000`,
      catatan: 'Tiap pasang baris adalah satu langkah: angka saat itu, lalu pembangkit yang di-XOR-kan tepat di bawah angka 1 terdepan.'
    },
    {
      petunjuk: 'Hitung waktu mengirim satu frame dulu. Waktu bolak-baliknya dua kali rambat.',
      jawab: `Waktu kirim: 8.000 bit / 10 Mbps = **0,8 ms**. Bolak-balik: 10 ms. Satu putaran: 10,8 ms.

Stop-and-wait: 0,8 / 10,8 = **7,4 persen**.

Supaya penuh, pengirim harus terus mengirim selama 10,8 ms: 10,8 / 0,8 = 13,5, jadi jendelanya minimal **14 frame**.`
    },
    {
      petunjuk: 'Bayangkan pengirim mengirim 8 frame, semuanya sampai, tetapi semua ACK-nya hilang.',
      jawab: `Nomor urutnya 0 sampai 7. Pengirim mengirim frame 0 sampai 7, semuanya diterima. Penerima sekarang menunggu frame **0 yang baru**.

Semua ACK hilang. Pengirim kehabisan waktu, lalu mengirim ulang frame **0 yang lama**. Penerima melihat nomor 0, persis yang ditunggunya, dan menerimanya sebagai data baru. Datanya terduplikasi tanpa ketahuan.

Dengan jendela 7, pengirim hanya mengirim 0 sampai 6. Penerima menunggu nomor 7, jadi frame 0 yang diulang langsung dikenali sebagai yang lama.`
    },
    {
      petunjuk: 'Seberapa sering tiap media merusak data, dan apa ruginya kalau perbaikannya diserahkan ke TCP?',
      jawab: `**Kabel** sangat jarang rusak. Menambah ACK di setiap frame hanya membuang waktu. Kerusakan yang sangat jarang itu cukup diurus TCP.

**Udara** terganggu microwave, tembok, dan tabrakan dengan perangkat lain. Kehilangan beberapa persen adalah hal biasa. Kalau diserahkan ke TCP, perbaikannya menunggu satu perjalanan penuh ke server, dan TCP mengira jaringannya macet lalu memperlambat kirimannya. Memperbaiki di tempat jauh lebih cepat.

Alasan tambahan: pengirim Wi-Fi tidak bisa mendengar tabrakan saat sedang mengirim. ACK adalah satu-satunya cara untuk mengetahui bahwa kirimannya sampai.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-ip-subnetting',
  judul: 'Pengalamatan IP & Subnetting',
  kategori: 'jaringan-komputer',
  tag: ['IP address', 'subnet mask', 'prefix', 'network address', 'broadcast', 'subnetting'],
  ringkas: 'Membaca alamat IP, memisahkan bagian jaringan dari host, dan menghitung isi sebuah subnet.',

  fungsi: `**Membagi satu jaringan menjadi beberapa bagian, dan menghitung alamat yang tersedia.**

Terpakai di:

- **Merancang jaringan** kantor, kampus, atau laboratorium
- **Konfigurasi router** — menentukan rentang tiap segmen
- **Menelusuri masalah** — memastikan dua perangkat memang sejaringan
- **Cloud** — VPC di AWS atau Azure menuntut kamu menentukan CIDR
- **Docker dan container** — masing-masing punya jaringan sendiri

Yang paling sering terpakai dan paling sering salah: **menghitung alamat host yang bisa dipakai**.

Rumusnya \`2^(32 - prefix) - 2\`. Dikurangi dua karena alamat pertama adalah **alamat jaringan** dan terakhir adalah **broadcast** — keduanya tidak bisa diberikan ke perangkat.`,

  feynman: {
    inti: `Alamat IP seperti **alamat rumah**: sebagian menunjukkan **nama jalan** (network), sebagian lagi **nomor rumah** (host). Angka /24 memberi tahu di mana nama jalan berakhir: 24 bit pertama adalah jalan, 8 bit sisanya nomor rumah.

Di setiap jalan ada dua nomor yang tidak boleh ditempati: nomor pertama adalah nama jalannya sendiri, dan nomor terakhir dipakai untuk **pengumuman ke seluruh jalan** (broadcast).

Ada juga jalan-jalan yang **khusus untuk dalam kompleks** (alamat privat). Jalan seperti itu boleh dipakai siapa saja di dalam rumahnya sendiri. Salah ketik satu angka bisa memindahkan kita dari kompleks sendiri ke alamat milik orang lain di internet.`,
    istilah: [
      { awam: 'nama jalan', teknis: 'network ID' },
      { awam: 'nomor rumah', teknis: 'host ID' },
      { awam: 'batas jalan dan nomor', teknis: 'prefix / subnet mask' },
      { awam: 'pengumuman ke seluruh jalan', teknis: 'broadcast address' },
      { awam: 'jalan khusus dalam kompleks', teknis: 'alamat privat (RFC 1918)' },
      { awam: 'pintu keluar jalan', teknis: 'gateway' }
    ],
    uji: [
      'Sebutkan tiga blok alamat privat IPv4.',
      'Berapa host valid di 192.168.30.0/24, dan berapa rentang pool DHCP-nya bila .1 dipakai router?',
      'Apa akibatnya bila LAN memakai blok alamat publik milik orang lain?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung subnet dengan cepat tanpa kalkulator, dan memeriksa apakah dua alamat berada di jaringan yang sama.`,
    alat: [
      'Kertas dan pensil',
      'Python 3 dengan modul `ipaddress`',
      'Cisco Packet Tracer kalau tersedia'
    ],
    langkah: [
      { judul: 'Hafal tabel blok subnet',
        isi: `Hafalkan yang ini; ia dipakai terus-menerus:

- \`/24\` → 256 alamat, blok kelipatan 1 pada oktet keempat
- \`/25\` → 128, \`/26\` → 64, \`/27\` → 32
- \`/28\` → 16, \`/29\` → 8, \`/30\` → 4

Alamat host yang bisa dipakai selalu **dikurangi dua**.` },
      { judul: 'Hitung satu subnet dengan tangan',
        isi: `Untuk \`192.168.1.0/26\`:

- ukuran blok 64
- subnet-nya: .0, .64, .128, .192
- untuk blok pertama: jaringan .0, host .1 sampai .62, broadcast .63

Kerjakan lima soal seperti ini di kertas sebelum memakai alat bantu. Kecepatan menghitungnya akan sangat berguna saat ujian dan saat bekerja.` },
      { judul: 'Periksa dengan Python',
        isi: `- \`import ipaddress\`
- \`net = ipaddress.ip_network('192.168.1.0/26')\`
- \`net.network_address\`, \`net.broadcast_address\`, \`net.num_addresses\`
- \`list(net.hosts())\` untuk daftar host yang bisa dipakai

Bandingkan dengan hitungan tanganmu. Kalau berbeda, cari di mana salahnya.` },
      { judul: 'Periksa apakah dua alamat sejaringan',
        isi: `- \`ipaddress.ip_address('192.168.1.70') in ipaddress.ip_network('192.168.1.0/26')\`

Hasilnya \`False\` — karena .70 ada di blok kedua, bukan pertama.

Ini penyebab masalah "kenapa tidak bisa saling ping" yang sangat sering terjadi, dan sekarang kamu bisa memeriksanya dalam satu baris.` },
      { judul: 'Kenali alamat khusus',
        isi: `- \`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\` — privat, tidak dirutekan di internet
- \`127.0.0.0/8\` — loopback
- \`169.254.0.0/16\` — APIPA, muncul saat **DHCP gagal**

Butir terakhir berguna: kalau komputermu mendapat alamat 169.254, itu tanda ia **tidak mendapat alamat dari DHCP** — dan itu langsung mempersempit pencarian masalahnya.` },
      { judul: 'Rancang jaringan untuk kebutuhan nyata',
        isi: `Diberi \`192.168.10.0/24\`, bagi untuk: 50 komputer laboratorium, 20 komputer kantor, 10 perangkat WiFi, dan 2 tautan router.

Hitung prefix yang tepat untuk masing-masing, lalu susun tanpa tumpang tindih.

Ini soal yang hampir pasti keluar di ujian, dan juga persis pekerjaan nyata.` }
    ],
    cek: [
      'Kamu bisa menghitung subnet /26 di kertas dalam waktu kurang dari satu menit',
      'Hitungan tanganmu cocok dengan hasil modul ipaddress',
      'Rancangan jaringanmu tidak punya rentang yang tumpang tindih'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa dihitung begitu',

  konsep: `
**Alamat IPv4** panjangnya **32 bit**, ditulis sebagai empat angka desimal 0-255 dipisah titik. Contoh: \`192.168.1.10\`.

Setiap alamat punya **dua bagian**:

- **Network ID** — menyatakan **jaringan mana**
- **Host ID** — menyatakan **perangkat mana** di jaringan itu

Yang menentukan batas keduanya adalah **subnet mask**.

**Subnet mask dan prefix**

Subnet mask adalah 32 bit juga, tetapi bentuknya khas: **deretan 1 diikuti deretan 0**. Bit **1** menandai bagian network, bit **0** menandai bagian host.

- \`255.255.255.0\` = 24 bit satu → ditulis **/24**
- \`255.255.255.192\` = 26 bit satu → ditulis **/26**

Bentuk **/n** disebut **prefix**, dan jauh lebih ringkas. Menuliskan \`192.168.1.10/24\` sudah menyatakan alamat dan mask sekaligus.

**Tiga alamat khusus dalam setiap subnet**

- **Network Address** — seluruh bit host bernilai **0**. Menyatakan jaringannya sendiri, **tidak boleh dipakai perangkat**.
- **Broadcast Address** — seluruh bit host bernilai **1**. Untuk mengirim ke semua perangkat sekaligus, **tidak boleh dipakai perangkat**.
- **Host valid** — semua yang di antara keduanya.

Dari situ muncul rumus yang dipakai di tugasmu:

**Jumlah host valid = 2ⁿ − 2**, dengan **n = jumlah bit host**

Pengurangan **2** itu **bukan pembulatan sembarangan** — ia karena dua alamat khusus di atas. Ini yang paling sering ditanyakan.

**Jumlah subnet**

Kalau kamu meminjam **m** bit dari bagian host untuk membuat subnet, jumlah subnetnya **2^m**.

**Kelas alamat**

Pembagian lama yang masih sering ditanyakan:

- **Kelas A** — 1-126, mask bawaan /8
- **Kelas B** — 128-191, mask bawaan /16
- **Kelas C** — 192-223, mask bawaan /24
- **Kelas D** — 224-239, untuk multicast
- **Kelas E** — 240-255, untuk percobaan

Perhatikan **127** dilewati: seluruh blok itu dipakai untuk **loopback**, alamat yang menunjuk ke diri sendiri.

Sistem kelas ini sudah **tidak dipakai lagi** — digantikan CIDR yang dibahas di topik berikutnya — tetapi istilahnya masih sering muncul.

**Alamat privat**

Blok yang boleh dipakai bebas di jaringan lokal dan **tidak dirutekan di internet**:

- \`10.0.0.0/8\`
- \`172.16.0.0/12\`
- \`192.168.0.0/16\`

Itulah kenapa alamat \`192.168.x.x\` muncul di hampir semua rumah — dan kenapa alamat itu tidak bentrok meski dipakai jutaan orang sekaligus.

**Cara menghitung**

Untuk menentukan network address dari sebuah alamat, lakukan **AND biner** antara alamat dan mask-nya. Bit host otomatis menjadi nol.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa dikurangi 2?\n#\n# /26 -> 26 bit network, 6 bit host\n#   2^6 = 64 alamat seluruhnya\n#\n#   bit host 000000 -> Network Address   (tidak dipakai)\n#   bit host 111111 -> Broadcast Address (tidak dipakai)\n#\n#   host valid = 64 - 2 = 62\n\n# Menemukan network address: AND biner\n#   alamat : 192.168.1.100 = ...01100100\n#   mask   : 255.255.255.192 = ...11000000\n#   AND    : 192.168.1.64   = ...01000000',
      penjelasan: `
Pengurangan **2** pada rumus \`2ⁿ − 2\` adalah hal yang paling sering ditanyakan, dan jawabannya bukan soal pembulatan.

Dalam setiap subnet, ada **dua pola bit host yang sudah dipesan**:

- **Semua nol** → **Network Address**. Ini nama jaringannya sendiri, yang dipakai router untuk menyatakan tujuan. Kalau kamu memberikannya ke sebuah komputer, router jadi tidak bisa membedakan antara *"kirim ke jaringan ini"* dan *"kirim ke komputer itu"*.
- **Semua satu** → **Broadcast Address**. Paket yang dikirim ke sini diterima **semua perangkat** di jaringan itu. Kalau dipakai satu komputer, setiap kali ada yang mengirim broadcast, komputer itu akan bingung.

Jadi dari 64 alamat pada /26, yang benar-benar bisa dipakai perangkat cuma **62**.

Sekarang cara menghitungnya dengan **AND biner**. Ini operasi yang sudah kamu kenal dari Logika Informatika: hasilnya 1 hanya kalau kedua bitnya 1.

Perhatikan apa yang dilakukan mask: **bagian network bertemu bit 1, sehingga isinya dipertahankan.** Bagian host bertemu bit 0, sehingga **hasilnya selalu nol**. Dengan satu operasi, bagian host dibersihkan dan yang tersisa adalah network address.

Ini alasan kenapa **subnet mask harus berupa deretan 1 lalu deretan 0** dan tidak boleh berselang-seling. Kalau maskanya \`11001100\`, batas antara network dan host jadi tidak jelas, dan operasi AND tidak lagi bermakna sebagai pemisah.

Untuk **broadcast address**, caranya kebalikan: pertahankan bagian network, lalu **isi seluruh bit host dengan 1**. Dalam kode, ini dikerjakan dengan OR terhadap kebalikan mask.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pengalamatan IP: hitung sendiri, tanpa pustaka
# ============================================

def ke_int(ip):
    a, b, c, d = (int(x) for x in ip.split("."))
    return (a << 24) | (b << 16) | (c << 8) | d

def ke_ip(n):
    return ".".join(str((n >> geser) & 255) for geser in (24, 16, 8, 0))

def mask_dari_prefix(p):
    return (0xFFFFFFFF << (32 - p)) & 0xFFFFFFFF

def biner(n):
    s = format(n, "032b")
    return ".".join(s[i:i+8] for i in range(0, 32, 8))


def analisis(ip, prefix):
    alamat = ke_int(ip)
    mask = mask_dari_prefix(prefix)

    network = alamat & mask                       # AND -> bit host jadi 0
    broadcast = network | (~mask & 0xFFFFFFFF)    # OR  -> bit host jadi 1
    bit_host = 32 - prefix
    total = 2 ** bit_host
    valid = total - 2 if bit_host >= 2 else 0

    print("  alamat        : " + ip + "/" + str(prefix))
    print("    biner       : " + biner(alamat))
    print("    subnet mask : " + ke_ip(mask))
    print("    mask biner  : " + biner(mask))
    print("    network     : " + ke_ip(network) + "   <- bit host semua 0")
    print("    broadcast   : " + ke_ip(broadcast) + "   <- bit host semua 1")
    if valid:
        print("    host valid  : " + ke_ip(network + 1) +
              "  s/d  " + ke_ip(broadcast - 1))
    print("    bit host    : " + str(bit_host) +
          "   -> 2^" + str(bit_host) + " = " + str(total) +
          " alamat, " + str(valid) + " host valid")
    print("")


print("--- membedah alamat IP ---")
analisis("192.168.1.100", 24)
analisis("192.168.1.100", 26)
analisis("10.20.30.40", 22)


# ============================================
# Kenapa dikurangi 2
# ============================================
print("--- kenapa 2^n - 2, bukan 2^n ---")
print("  prefix  bit host   total   dipesan   host valid")
for p in [24, 25, 26, 27, 28, 30]:
    bit = 32 - p
    total = 2 ** bit
    print("   /" + str(p) + "      " + str(bit).rjust(2) +
          format(total, "10,") + "         2" +
          format(total - 2, "12,"))
print("")
print("  Dua yang dipesan: Network Address (bit host semua 0)")
print("  dan Broadcast Address (bit host semua 1).")


# ============================================
# Membagi satu jaringan jadi beberapa subnet
# ============================================
print("")
print("--- membagi 192.168.1.0/24 menjadi 4 subnet ---")
print("  pinjam 2 bit dari host -> 2^2 = 4 subnet, jadi /26")
print("")
dasar = ke_int("192.168.1.0")
for i in range(4):
    net = dasar + i * 64
    print("  subnet " + str(i) + ": " + ke_ip(net) + "/26" +
          "   host " + ke_ip(net + 1) + " - " + ke_ip(net + 62) +
          "   broadcast " + ke_ip(net + 63))


# ============================================
# Alamat privat & khusus
# ============================================
print("")
print("--- alamat privat: tidak dirutekan di internet ---")
for blok, prefix in [("10.0.0.0", 8), ("172.16.0.0", 12),
                     ("192.168.0.0", 16)]:
    jumlah = 2 ** (32 - prefix)
    print("  " + (blok + "/" + str(prefix)).ljust(18) +
          format(jumlah, ">15,") + " alamat")

print("")
print("  127.0.0.0/8 dipesan untuk LOOPBACK -- alamat yang")
print("  menunjuk ke diri sendiri. Itu sebabnya kelas A")
print("  berhenti di 126, bukan 127.")


# ============================================
# Memeriksa apakah dua alamat SEJARINGAN
# ============================================
print("")
print("--- apakah dua alamat berada di jaringan yang sama? ---")
def sejaringan(ip1, ip2, prefix):
    m = mask_dari_prefix(prefix)
    return (ke_int(ip1) & m) == (ke_int(ip2) & m)

uji = [
    ("192.168.1.10", "192.168.1.200", 24),
    ("192.168.1.10", "192.168.1.200", 26),
    ("192.168.1.10", "192.168.2.10",  24),
]
for a, b, p in uji:
    hasil = "YA" if sejaringan(a, b, p) else "TIDAK"
    print("  " + a.ljust(15) + " & " + b.ljust(15) +
          " pada /" + str(p) + " -> " + hasil)

print("")
print("  Perhatikan pasangan pertama dan kedua: alamat yang SAMA,")
print("  prefix berbeda, hasilnya berbeda. Prefix-lah yang")
print("  menentukan batas jaringan, bukan alamatnya sendiri.")`
  },

  output: `--- membedah alamat IP ---
  alamat        : 192.168.1.100/24
    biner       : 11000000.10101000.00000001.01100100
    subnet mask : 255.255.255.0
    mask biner  : 11111111.11111111.11111111.00000000
    network     : 192.168.1.0   <- bit host semua 0
    broadcast   : 192.168.1.255   <- bit host semua 1
    host valid  : 192.168.1.1  s/d  192.168.1.254
    bit host    : 8   -> 2^8 = 256 alamat, 254 host valid

  alamat        : 192.168.1.100/26
    biner       : 11000000.10101000.00000001.01100100
    subnet mask : 255.255.255.192
    mask biner  : 11111111.11111111.11111111.11000000
    network     : 192.168.1.64   <- bit host semua 0
    broadcast   : 192.168.1.127   <- bit host semua 1
    host valid  : 192.168.1.65  s/d  192.168.1.126
    bit host    : 6   -> 2^6 = 64 alamat, 62 host valid

  alamat        : 10.20.30.40/22
    biner       : 00001010.00010100.00011110.00101000
    subnet mask : 255.255.252.0
    mask biner  : 11111111.11111111.11111100.00000000
    network     : 10.20.28.0   <- bit host semua 0
    broadcast   : 10.20.31.255   <- bit host semua 1
    host valid  : 10.20.28.1  s/d  10.20.31.254
    bit host    : 10   -> 2^10 = 1024 alamat, 1022 host valid

--- kenapa 2^n - 2, bukan 2^n ---
  prefix  bit host   total   dipesan   host valid
   /24       8       256         2         254
   /25       7       128         2         126
   /26       6        64         2          62
   /27       5        32         2          30
   /28       4        16         2          14
   /30       2         4         2           2

  Dua yang dipesan: Network Address (bit host semua 0)
  dan Broadcast Address (bit host semua 1).

--- membagi 192.168.1.0/24 menjadi 4 subnet ---
  pinjam 2 bit dari host -> 2^2 = 4 subnet, jadi /26

  subnet 0: 192.168.1.0/26   host 192.168.1.1 - 192.168.1.62   broadcast 192.168.1.63
  subnet 1: 192.168.1.64/26   host 192.168.1.65 - 192.168.1.126   broadcast 192.168.1.127
  subnet 2: 192.168.1.128/26   host 192.168.1.129 - 192.168.1.190   broadcast 192.168.1.191
  subnet 3: 192.168.1.192/26   host 192.168.1.193 - 192.168.1.254   broadcast 192.168.1.255

--- alamat privat: tidak dirutekan di internet ---
  10.0.0.0/8             16,777,216 alamat
  172.16.0.0/12           1,048,576 alamat
  192.168.0.0/16             65,536 alamat

  127.0.0.0/8 dipesan untuk LOOPBACK -- alamat yang
  menunjuk ke diri sendiri. Itu sebabnya kelas A
  berhenti di 126, bukan 127.

--- apakah dua alamat berada di jaringan yang sama? ---
  192.168.1.10    & 192.168.1.200   pada /24 -> YA
  192.168.1.10    & 192.168.1.200   pada /26 -> TIDAK
  192.168.1.10    & 192.168.2.10    pada /24 -> TIDAK

  Perhatikan pasangan pertama dan kedua: alamat yang SAMA,
  prefix berbeda, hasilnya berbeda. Prefix-lah yang
  menentukan batas jaringan, bukan alamatnya sendiri.`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Rancangan LAN kelompok kami di port ether3 adalah 192.168.30.0/24:

| Bagian | Alamat |
|---|---|
| Network | 192.168.30.0 |
| Gateway (router) | 192.168.30.1 |
| Pool DHCP | 192.168.30.2 – 192.168.30.254 |
| Broadcast | 192.168.30.255 |
| Host valid | 2⁸ − 2 = 254 |

Namun screenshot form penambahan alamat menunjukkan kolom Address berisi **192.108.30.1/24**, sedangkan kolom Network 192.168.30.0. Dari screenshot saja tidak terlihat apakah salah ketik itu sempat diperbaiki. Pelajarannya tetap penting. 192.108.x.x **bukan** alamat privat: blok privat hanya 10.0.0.0/8, 172.16.0.0/12, dan 192.168.0.0/16. RouterOS menghitung network dari alamat dan prefix, sehingga router akan menganggap 192.108.30.0/24 sebagai jaringan lokal. Klien di LAN tetap bisa ke internet lewat NAT, tetapi alamat publik asli di blok 192.108.30.0/24 tidak akan pernah terjangkau dari LAN. Langkah sederhana setelah menekan Apply: periksa daftar alamat dan pastikan kolom Network sesuai rancangan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai rumus 2 pangkat n tanpa mengurangi 2 saat menghitung jumlah host.',
      kenapa: 'Dua alamat dalam setiap subnet sudah dipesan: yang bit host-nya semua nol untuk Network Address dan yang semua satu untuk Broadcast Address. Melupakannya membuat perancangan subnet meleset, dan pada subnet kecil seperti /30 kesalahannya fatal karena dari 4 alamat hanya 2 yang benar-benar bisa dipakai.',
      benar: 'Selalu pakai 2 pangkat n dikurangi 2, dan ingat alasannya bukan pembulatan melainkan dua alamat yang memang dipesan.'
    },
    {
      salah: 'Mengira dua alamat yang tiga oktet pertamanya sama pasti berada di jaringan yang sama.',
      kenapa: 'Yang menentukan batas jaringan adalah prefix, bukan kemiripan angkanya. Alamat 192.168.1.10 dan 192.168.1.200 sejaringan pada /24 tetapi berbeda jaringan pada /26. Salah paham ini membuat perangkat tidak bisa saling terhubung padahal alamatnya terlihat mirip.',
      benar: 'Hitung network address masing-masing dengan operasi AND terhadap mask, lalu bandingkan hasilnya.'
    },
    {
      salah: 'Memberikan network address atau broadcast address ke sebuah perangkat.',
      kenapa: 'Network address dipakai router untuk menyatakan jaringannya, dan broadcast address dipakai mengirim ke semua perangkat sekaligus. Memberikannya ke satu komputer membuat perilaku jaringan menjadi kacau, dan gejalanya sering berupa perangkat yang kadang bisa kadang tidak bisa dihubungi.',
      benar: 'Pakai hanya alamat di antara keduanya. Host pertama adalah network address ditambah satu, host terakhir adalah broadcast dikurangi satu.'
    },
    {
      salah: 'Menyangka subnet mask boleh berpola berselang-seling seperti 255.255.0.255.',
      kenapa: 'Subnet mask harus berupa deretan bit 1 diikuti deretan bit 0 tanpa putus, karena tugasnya memisahkan bagian network dari bagian host di satu titik. Pola berselang membuat batas itu tidak jelas dan operasi AND kehilangan maknanya sebagai pemisah.',
      benar: 'Periksa bentuk binernya. Semua mask yang sah bisa ditulis sebagai prefix garis miring n, dan yang tidak bisa berarti tidak sah.'
    }
  ],

  analogi: `Bayangkan alamat rumah lengkap: **"Jalan Melati Nomor 17"**.

**Network ID** adalah **nama jalannya** — menyatakan kompleks mana. **Host ID** adalah **nomor rumahnya** — menyatakan rumah mana di jalan itu.

**Subnet mask** adalah **aturan sampai mana bagian nama jalan berakhir**. Dan inilah yang sering mengejutkan: **alamat yang sama bisa berada di kompleks berbeda kalau aturannya berbeda.**

Bayangkan Jalan Melati sepanjang 254 rumah. Dengan aturan */24*, semuanya satu kompleks — nomor 10 dan nomor 200 bertetangga. Tetapi kalau pengurus memutuskan membaginya jadi empat kompleks dengan aturan */26*, maka nomor 10 dan nomor 200 kini **berada di kompleks berbeda** dan surat di antara keduanya harus lewat pos.

Alamatnya tidak berubah sama sekali. **Aturannya yang berubah.**

Sekarang **dua alamat yang dipesan** di tiap kompleks:

- **Nomor paling awal** adalah **papan nama kompleksnya**. Kamu tidak bisa tinggal di papan nama.
- **Nomor paling akhir** adalah **pengeras suara kompleks**. Apa pun yang diumumkan di situ terdengar semua rumah. Kamu juga tidak bisa tinggal di pengeras suara.

Jadi dari 64 nomor, yang bisa ditinggali cuma **62**. Itulah asal \`2ⁿ − 2\`, dan sekarang jelas kenapa bukan pembulatan.

Dan **alamat privat** seperti \`192.168.x.x\` adalah **nomor rumah di dalam sebuah gedung apartemen**. Setiap gedung punya "Kamar 101", dan itu tidak masalah — karena **surat dari luar tidak pernah dialamatkan ke kamar langsung**, melainkan ke gedungnya, lalu resepsionis yang meneruskan. Resepsionis itulah router NAT-mu.`,

  latihan: [
    'Untuk alamat 192.168.10.77/27, tentukan subnet mask, network address, broadcast address, rentang host valid, dan jumlah host valid.',
    'Jelaskan kenapa rumus jumlah host adalah 2 pangkat n dikurangi 2, dan alamat mana saja yang dipesan.',
    'Bagilah jaringan 172.16.0.0/16 menjadi 8 subnet berukuran sama. Tentukan prefix barunya dan tuliskan network address tiap subnet.',
    'Tentukan apakah 10.1.5.100 dan 10.1.6.200 berada di jaringan yang sama untuk prefix /16, /22, dan /24. Tunjukkan perhitungan AND-nya.',
    'Sebutkan tiga blok alamat privat beserta prefixnya, dan jelaskan kenapa alamat 192.168.1.1 bisa dipakai jutaan rumah sekaligus tanpa bentrok.',
    'Jelaskan kenapa kelas A berhenti di 126 dan bukan 127, lalu jelaskan fungsi blok 127.0.0.0/8.'
  ],
  kunci: [
    {
      petunjuk: '/27 menyisakan 5 bit host, jadi tiap blok berisi 32 alamat. Di blok mana 77 berada?',
      jawab: `Kelipatan 32: 0, 32, **64**, 96. Angka 77 berada di blok 64 sampai 95.

- Subnet mask: **255.255.255.224** (256 − 32)
- Network: **192.168.10.64**
- Broadcast: **192.168.10.95**
- Host valid: **192.168.10.65 sampai 192.168.10.94**
- Jumlah: 2⁵ − 2 = **30**`
    },
    {
      petunjuk: 'Dengan n bit host ada 2 pangkat n pola. Dua pola mana yang punya arti khusus?',
      jawab: `- **Semua bit host 0**: alamat jaringan itu sendiri, misalnya 192.168.1.0/24. Dipakai di tabel routing.
- **Semua bit host 1**: broadcast, misalnya 192.168.1.255. Dipakai untuk mengirim ke semua perangkat.

Sisanya, 2ⁿ − 2, boleh dipasang di perangkat.

Pengecualiannya **/31** untuk sambungan antara dua router: kedua alamatnya boleh dipakai (RFC 3021). Dan /32 berarti satu alamat saja.`
    },
    {
      petunjuk: '8 = 2³, jadi pinjam 3 bit. Di oktet ketiga, loncatannya 256 / 8.',
      jawab: `Prefix barunya 16 + 3 = **/19**. Tiap subnet berisi 2¹³ = 8.192 alamat, jadi loncatannya **32** di oktet ketiga.

1. 172.16.0.0/19
2. 172.16.32.0/19
3. 172.16.64.0/19
4. 172.16.96.0/19
5. 172.16.128.0/19
6. 172.16.160.0/19
7. 172.16.192.0/19
8. 172.16.224.0/19

Tiap subnet memuat 8.190 host.`
    },
    {
      petunjuk: 'Yang menentukan hanya oktet ketiga: 5 dan 6. AND-kan masing-masing dengan mask-nya.',
      jawab: `| Prefix | Mask oktet ketiga | 5 AND mask | 6 AND mask | Hasil |
|---|---|---|---|---|
| /16 | 0 | 0 | 0 | sama (10.1.0.0) |
| /22 | 252 | 4 | 4 | sama (10.1.4.0) |
| /24 | 255 | 5 | 6 | **berbeda** |

Untuk /22: 252 = 11111100, 5 = 00000101, dan 6 = 00000110. Dua bit terakhirnya dibuang, jadi keduanya menjadi 00000100, yaitu 4.`
    },
    {
      petunjuk: 'Apakah router di internet mau meneruskan alamat seperti itu?',
      jawab: `- **10.0.0.0/8**
- **172.16.0.0/12**, yaitu 172.16.x.x sampai 172.31.x.x
- **192.168.0.0/16**

Alamat ini hanya berarti **di dalam** jaringan masing-masing, seperti "kamar nomor 1" yang ada di setiap hotel. Paket dengan alamat privat tidak diteruskan di internet. Saat keluar, router menggantinya dengan alamat publik lewat NAT.

Bentrokan baru terjadi kalau dua jaringan seperti itu **disambungkan**, misalnya lewat VPN dari rumah yang memakai blok yang sama dengan kantornya.`
    },
    {
      petunjuk: 'Apa yang terjadi kalau kamu mengirim paket ke 127.0.0.1?',
      jawab: `Secara bit, 127 termasuk kelas A. Tetapi seluruh blok **127.0.0.0/8** dipesan untuk **loopback**, jadi tidak bisa diberikan ke jaringan mana pun.

Paket ke 127.0.0.1 tidak pernah keluar ke kartu jaringan. Ia langsung kembali ke komputer yang sama. Gunanya:

- menguji server di laptop sendiri tanpa jaringan
- menjalankan layanan yang hanya boleh dijangkau dari komputer itu, misalnya basis data

Di IPv6 cukup satu alamat, yaitu \`::1\`. Blok 0.0.0.0/8 juga dipesan, karena itu kelas A dimulai dari 1.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-vlsm-cidr',
  judul: 'VLSM, CIDR & Summarization',
  kategori: 'jaringan-komputer',
  tag: ['VLSM', 'FLSM', 'CIDR', 'summarization', 'supernetting', 'efisiensi alamat'],
  ringkas: 'Membagi alamat sesuai kebutuhan nyata, bukan dipukul rata — dan meringkas rute agar router tidak kewalahan.',

  fungsi: `**Membagi alamat sesuai kebutuhan nyata, bukan sama rata — supaya tidak boros.**

Terpakai di:

- **Merancang jaringan** yang tiap bagiannya berbeda ukuran
- **Menghemat alamat** — penting sekali pada IPv4 yang sudah habis
- **Meringkas rute** — mengurangi jumlah baris di tabel perutean
- **Cloud** — merancang subnet VPC yang tidak boros

Bedanya dengan subnetting biasa: **VLSM mengizinkan tiap subnet berukuran berbeda.**

Membagi \`/24\` menjadi empat \`/26\` yang sama besar berarti bagian yang cuma butuh 2 alamat tetap mendapat 62 — dan 60 alamat terbuang.

VLSM memberi masing-masing sebesar yang dibutuhkannya.`,

  feynman: {
    inti: `Membagi alamat IP seperti **memotong kue untuk tamu yang jumlahnya berbeda-beda**. FLSM memotong semua potongan sama besar, mengikuti tamu terbanyak, sehingga banyak kue tersisa. VLSM memotong sesuai kebutuhan setiap meja.

CIDR membuat ukuran potongan bebas (/26, /29, /30), bukan hanya tiga ukuran kelas lama. Karena potongannya rapi, beberapa potongan bersebelahan juga bisa **disebut sekaligus** dengan satu nama yang lebih besar (summarization).

Tetapi menghemat hanya penting bila kuenya **langka**. Ada satu aturan yang tidak boleh dilanggar meskipun kue berlimpah: dua meja tidak boleh memakai **potongan yang sama**.`,
    istilah: [
      { awam: 'semua potongan sama besar', teknis: 'FLSM' },
      { awam: 'potongan sesuai kebutuhan', teknis: 'VLSM' },
      { awam: 'ukuran potongan bebas', teknis: 'CIDR' },
      { awam: 'menyebut beberapa potongan sekaligus', teknis: 'summarization / supernetting' },
      { awam: 'dua meja memakai potongan yang sama', teknis: 'overlapping subnet' }
    ],
    uji: [
      'Kenapa LAN di balik NAT jarang perlu dihemat dengan VLSM?',
      'Apa yang terjadi bila LAN di port lokal tumpang tindih dengan jaringan di port internet?',
      'Kapan VLSM benar-benar penting?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa merancang pembagian alamat dengan VLSM tanpa tumpang tindih, dan meringkas beberapa rute jadi satu.`,
    alat: [
      'Kertas',
      'Python 3 dengan `ipaddress`',
      'Packet Tracer kalau tersedia'
    ],
    langkah: [
      { judul: 'Urutkan kebutuhan dari yang TERBESAR',
        isi: `Ini aturan yang tidak boleh dilanggar. Alokasikan yang terbesar dulu.

Kalau kamu mulai dari yang kecil, blok besar tidak akan muat lagi di sisa yang terpecah-pecah — dan kamu harus mengulang dari awal.` },
      { judul: 'Hitung prefix untuk tiap kebutuhan',
        isi: `Untuk 50 host, kamu butuh sedikitnya 52 alamat termasuk jaringan dan broadcast. Blok terkecil yang cukup adalah 64, jadi \`/26\`.

Untuk 2 host pada tautan antar router: butuh 4, jadi \`/30\`.

Selalu bulatkan **ke atas** ke pangkat dua berikutnya.` },
      { judul: 'Alokasikan berurutan tanpa celah',
        isi: `Mulai dari alamat pertama, alokasikan blok terbesar, lalu lanjutkan dari alamat berikutnya.

Tulis tabelnya: nama bagian, jaringan, rentang host, broadcast, dan prefix.

Tabel ini yang akan kamu masukkan ke konfigurasi router, jadi buat serapi mungkin.` },
      { judul: 'Periksa tumpang tindih dengan kode',
        isi: `- \`net1.overlaps(net2)\` di modul ipaddress

Periksa **setiap pasangan** subnet-mu. Satu tumpang tindih saja membuat sebagian perangkat tidak bisa berkomunikasi, dan gejalanya sangat membingungkan.` },
      { judul: 'Hitung pemborosannya',
        isi: `Bandingkan total alamat yang dialokasikan dengan yang benar-benar dibutuhkan, untuk pembagian sama rata dan untuk VLSM.

Selisihnya akan besar, dan itu penjelasan paling langsung tentang kenapa VLSM ada.` },
      { judul: 'Ringkas beberapa rute jadi satu',
        isi: `Empat jaringan \`/26\` yang berurutan bisa diringkas menjadi satu \`/24\`.

- \`ipaddress.collapse_addresses([...])\` melakukannya untukmu

Di router nyata, ini mengurangi tabel perutean dari ratusan baris menjadi belasan — dan itu berpengaruh besar pada kecepatan.` }
    ],
    cek: [
      'Tidak ada dua subnet-mu yang tumpang tindih, diperiksa dengan kode',
      'Tiap bagian mendapat alamat yang cukup tetapi tidak berlebihan',
      'Kamu bisa meringkas beberapa subnet berurutan menjadi satu rute'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa dihitung begitu',

  konsep: `
Topik ini langsung mengikuti tugas Quiz Jaringan Komputer 2 milikmu, yang membahas perancangan pengalamatan IP dengan VLSM, membandingkannya dengan FLSM, lalu menjelaskan CIDR dan summarization.

**FLSM — semua subnet berukuran sama**

*Fixed Length Subnet Mask* membagi jaringan menjadi subnet yang **semuanya berukuran sama**, mengikuti kebutuhan **terbesar**.

Masalahnya langsung terlihat: kalau satu segmen butuh 100 host dan segmen lain cuma butuh 2, keduanya tetap dapat jatah yang sama. **Sebagian besar alamat terbuang.**

**VLSM — ukuran menyesuaikan kebutuhan**

*Variable Length Subnet Mask* memberi tiap subnet **prefix yang berbeda-beda**, sesuai kebutuhan nyatanya.

**Langkah-langkah perancangan VLSM**

Tugasmu merumuskannya, dan urutannya penting:

- **Analisis kebutuhan** — daftar segmen jaringan yang diperlukan beserta jumlah host tiap segmen.
- **Sortir kebutuhan** — urutkan dari yang **paling banyak** butuh host ke yang paling sedikit.
- **Tentukan kebutuhan bit** — cari nilai **n** terkecil sehingga **2ⁿ − 2 ≥ jumlah host** yang dibutuhkan.
- **Alokasikan** blok mulai dari yang terbesar, berurutan.

**Kenapa harus diurutkan dari besar ke kecil?**

Ini bagian yang paling sering ditanyakan, dan alasannya soal **penyelarasan blok**.

Setiap blok berukuran 2ⁿ harus dimulai pada alamat yang merupakan **kelipatan ukurannya sendiri**. Blok /26 berukuran 64 harus mulai di 0, 64, 128, atau 192 — tidak boleh di 32.

Kalau kamu mengalokasikan yang kecil lebih dulu, alamat awal untuk blok besar menjadi **tidak selaras**, dan kamu terpaksa membuang ruang di depannya. Mengurutkan dari besar ke kecil membuat setiap blok berikutnya **otomatis jatuh pada batas yang benar**.

**CIDR**

*Classless Inter-Domain Routing* menghapus sistem kelas A, B, C. Alih-alih mask bawaan yang dipatok kelas, **prefix bisa berapa pun** dari /0 sampai /32.

Dua manfaatnya:

- **Alokasi lebih luwes.** Organisasi yang butuh 500 alamat bisa diberi /23, bukan dipaksa mengambil seluruh kelas B yang berisi 65 ribu.
- **Memungkinkan summarization**, yang dibahas berikutnya.

**Summarization / Supernetting**

Kebalikan dari subnetting: **menggabungkan beberapa jaringan berdekatan menjadi satu entri rute**.

Kalau sebuah router harus mengetahui rute ke \`192.168.0.0/24\`, \`192.168.1.0/24\`, \`192.168.2.0/24\`, dan \`192.168.3.0/24\`, keempatnya bisa diringkas menjadi **satu** entri: \`192.168.0.0/22\`.

**Kenapa ini penting?** Tabel rute internet berisi ratusan ribu entri. Tanpa summarization, jumlahnya akan berlipat-lipat, dan setiap router harus menyimpan serta menyisir tabel yang jauh lebih besar. Meringkas rute **mengurangi ukuran tabel, mempercepat pencarian, dan mengurangi lalu lintas pembaruan rute**.

**Cara menghitung summary**

- Tulis seluruh alamat jaringan dalam biner
- Cari **berapa bit terdepan yang sama persis** di semuanya
- Jumlah bit itulah prefix ringkasannya
- Network address-nya adalah bit yang sama itu, sisanya nol

Syaratnya: jaringan yang diringkas harus **berurutan** dan **jumlahnya pangkat dua**, serta blok gabungannya harus **selaras**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa VLSM harus diurutkan BESAR ke KECIL\n#\n# Kebutuhan: 100, 50, 2 host  dari 192.168.1.0/24\n#\n# SALAH -- kecil dulu:\n#   /30 (2 host)   -> 192.168.1.0   - 3\n#   /26 (50 host)  -> harus mulai di kelipatan 64\n#                     alamat 4-63 TERBUANG\n#\n# BENAR -- besar dulu:\n#   /25 (100 host) -> 192.168.1.0   - 127\n#   /26 (50 host)  -> 192.168.1.128 - 191\n#   /30 (2 host)   -> 192.168.1.192 - 195\n#   tidak ada yang terbuang di antaranya',
      penjelasan: `
Aturan **besar ke kecil** bukan soal kerapian — ia soal **penyelarasan blok**, dan tanpanya alamat benar-benar terbuang.

Aturannya: blok berukuran 2ⁿ **harus dimulai pada alamat yang merupakan kelipatan 2ⁿ**. Blok 64 alamat harus mulai di 0, 64, 128, atau 192. Ia **tidak boleh** mulai di 4 atau 32.

Alasannya kembali ke cara kerja mask. Network address diperoleh dengan operasi AND, yang **memaksa bit host menjadi nol**. Kalau blok /26 dimulai di alamat 4, maka bit host-nya bukan nol — dan alamat itu **bukan network address yang sah**.

Sekarang lihat contoh yang salah. Setelah blok /30 memakai alamat 0 sampai 3, blok /26 berikutnya **tidak bisa** mulai di alamat 4. Ia harus menunggu sampai kelipatan 64 berikutnya, yaitu alamat 64. **Alamat 4 sampai 63 hangus** — 60 alamat terbuang untuk menghemat 4.

Dengan urutan besar ke kecil, persoalan itu **tidak pernah muncul**. Blok besar selalu berukuran kelipatan blok yang lebih kecil, sehingga ujung sebuah blok besar **selalu jatuh tepat** pada batas yang sah untuk blok berikutnya.

Ini juga menjelaskan kenapa **VLSM jauh lebih hemat daripada FLSM**. Pada contoh di atas, FLSM harus memakai /25 untuk **ketiga** segmen karena mengikuti kebutuhan terbesar — dan segmen yang cuma butuh 2 host mendapat 126 alamat. Dari 254 alamat yang tersedia, satu /24 bahkan **tidak cukup** untuk tiga segmen dengan FLSM.

Perhatikan juga cara menentukan bit host: cari **n terkecil** dengan \`2ⁿ − 2 ≥ kebutuhan\`. Untuk 50 host, \`2⁵ − 2 = 30\` kurang, sedangkan \`2⁶ − 2 = 62\` cukup. Jadi n = 6, dan prefixnya \`32 − 6 = /26\`.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# VLSM, FLSM, dan Summarization
# ============================================
import math

def ke_int(ip):
    a, b, c, d = (int(x) for x in ip.split("."))
    return (a << 24) | (b << 16) | (c << 8) | d

def ke_ip(n):
    return ".".join(str((n >> g) & 255) for g in (24, 16, 8, 0))

def bit_host_untuk(jumlah):
    """n terkecil dengan 2^n - 2 >= jumlah host."""
    n = 1
    while (2 ** n) - 2 < jumlah:
        n += 1
    return n


# ---------- Kebutuhan jaringan ----------
KEBUTUHAN = [
    ("Lab Komputer",  100),
    ("Ruang Dosen",    50),
    ("Perpustakaan",   25),
    ("Kantor TU",      10),
    ("Link Router",     2),
]

BLOK = "192.168.1.0"
PREFIX_AWAL = 24
TERSEDIA = 2 ** (32 - PREFIX_AWAL)

print("blok tersedia : " + BLOK + "/" + str(PREFIX_AWAL) +
      "  (" + str(TERSEDIA) + " alamat)")
print("")


# ============================================
# FLSM: semua subnet SAMA BESAR
# ============================================
print("--- FLSM: ukuran dipukul rata ---")
terbesar = max(k[1] for k in KEBUTUHAN)
n = bit_host_untuk(terbesar)
ukuran = 2 ** n
prefix = 32 - n
muat = TERSEDIA // ukuran

print("  kebutuhan terbesar : " + str(terbesar) + " host")
print("  semua subnet jadi  : /" + str(prefix) +
      " (" + str(ukuran) + " alamat, " + str(ukuran - 2) + " host)")
print("  subnet yang muat   : " + str(muat) +
      "  padahal dibutuhkan " + str(len(KEBUTUHAN)))
print("")

terpakai_flsm = 0
for nama, butuh in KEBUTUHAN:
    terbuang = (ukuran - 2) - butuh
    terpakai_flsm += ukuran
    print("  " + nama.ljust(16) + "butuh " + str(butuh).rjust(3) +
          "  dapat " + str(ukuran - 2).rjust(3) +
          "  TERBUANG " + str(terbuang).rjust(3))

print("")
print("  total alamat dibutuhkan: " + str(terpakai_flsm) +
      "  padahal cuma ada " + str(TERSEDIA))
print("  -> satu /24 TIDAK CUKUP dengan FLSM")


# ============================================
# VLSM: ukuran menyesuaikan kebutuhan
# ============================================
print("")
print("--- VLSM: diurutkan BESAR ke KECIL ---")
urut = sorted(KEBUTUHAN, key=lambda x: -x[1])
mulai = ke_int(BLOK)
total_terbuang = 0

print("  segmen          butuh  bit  prefix  ukuran  network         broadcast")
for nama, butuh in urut:
    n = bit_host_untuk(butuh)
    ukuran = 2 ** n
    prefix = 32 - n
    net = mulai
    brd = mulai + ukuran - 1
    terbuang = (ukuran - 2) - butuh
    total_terbuang += terbuang

    print("  " + nama.ljust(16) + str(butuh).rjust(4) +
          str(n).rjust(6) + ("/" + str(prefix)).rjust(8) +
          str(ukuran).rjust(8) + "  " + ke_ip(net).ljust(16) +
          ke_ip(brd))
    mulai += ukuran

terpakai = mulai - ke_int(BLOK)
print("")
print("  alamat terpakai : " + str(terpakai) + " dari " + str(TERSEDIA))
print("  sisa bebas      : " + str(TERSEDIA - terpakai))
print("  terbuang dalam subnet: " + str(total_terbuang))
print("  -> satu /24 CUKUP, bahkan masih bersisa")


# ============================================
# Kenapa harus diurutkan besar ke kecil
# ============================================
print("")
print("--- bukti: kalau diurutkan KECIL ke BESAR ---")
mulai = ke_int(BLOK)
hangus_total = 0
for nama, butuh in sorted(KEBUTUHAN, key=lambda x: x[1]):
    n = bit_host_untuk(butuh)
    ukuran = 2 ** n
    # Blok harus mulai di kelipatan ukurannya sendiri
    selaras = ((mulai + ukuran - 1) // ukuran) * ukuran
    hangus = selaras - mulai
    hangus_total += hangus
    catatan = ("  <- " + str(hangus) + " alamat HANGUS") if hangus else ""
    print("  " + nama.ljust(16) + "/" + str(32 - n) +
          "  mulai " + ke_ip(selaras) + catatan)
    mulai = selaras + ukuran

print("")
print("  total hangus karena tidak selaras: " + str(hangus_total))
print("  Blok 2^n WAJIB mulai di kelipatan 2^n. Mengurutkan")
print("  dari besar ke kecil membuat setiap blok berikutnya")
print("  otomatis jatuh di batas yang sah.")


# ============================================
# Summarization: menggabungkan rute
# ============================================
print("")
print("--- summarization: 4 rute jadi 1 ---")
RUTE = ["192.168.0.0", "192.168.1.0", "192.168.2.0", "192.168.3.0"]

for r in RUTE:
    print("  " + r + "/24   " + format(ke_int(r), "032b"))

# Cari berapa bit terdepan yang SAMA di semua rute
angka = [ke_int(r) for r in RUTE]
sama = 32
for i in range(32):
    bit = (angka[0] >> (31 - i)) & 1
    if any(((a >> (31 - i)) & 1) != bit for a in angka):
        sama = i
        break

ringkas = angka[0] & ((0xFFFFFFFF << (32 - sama)) & 0xFFFFFFFF)
print("")
print("  bit terdepan yang sama : " + str(sama))
print("  ringkasan              : " + ke_ip(ringkas) + "/" + str(sama))
print("")
print("  4 entri tabel rute -> 1 entri.")
print("  Pada tabel rute internet yang berisi ratusan ribu entri,")
print("  penghematan seperti ini menentukan apakah router sanggup.")`
  },

  output: `blok tersedia : 192.168.1.0/24  (256 alamat)

--- FLSM: ukuran dipukul rata ---
  kebutuhan terbesar : 100 host
  semua subnet jadi  : /25 (128 alamat, 126 host)
  subnet yang muat   : 2  padahal dibutuhkan 5

  Lab Komputer    butuh 100  dapat 126  TERBUANG  26
  Ruang Dosen     butuh  50  dapat 126  TERBUANG  76
  Perpustakaan    butuh  25  dapat 126  TERBUANG 101
  Kantor TU       butuh  10  dapat 126  TERBUANG 116
  Link Router     butuh   2  dapat 126  TERBUANG 124

  total alamat dibutuhkan: 640  padahal cuma ada 256
  -> satu /24 TIDAK CUKUP dengan FLSM

--- VLSM: diurutkan BESAR ke KECIL ---
  segmen          butuh  bit  prefix  ukuran  network         broadcast
  Lab Komputer     100     7     /25     128  192.168.1.0     192.168.1.127
  Ruang Dosen       50     6     /26      64  192.168.1.128   192.168.1.191
  Perpustakaan      25     5     /27      32  192.168.1.192   192.168.1.223
  Kantor TU         10     4     /28      16  192.168.1.224   192.168.1.239
  Link Router        2     2     /30       4  192.168.1.240   192.168.1.243

  alamat terpakai : 244 dari 256
  sisa bebas      : 12
  terbuang dalam subnet: 47
  -> satu /24 CUKUP, bahkan masih bersisa

--- bukti: kalau diurutkan KECIL ke BESAR ---
  Link Router     /30  mulai 192.168.1.0
  Kantor TU       /28  mulai 192.168.1.16  <- 12 alamat HANGUS
  Perpustakaan    /27  mulai 192.168.1.32
  Ruang Dosen     /26  mulai 192.168.1.64
  Lab Komputer    /25  mulai 192.168.1.128

  total hangus karena tidak selaras: 12
  Blok 2^n WAJIB mulai di kelipatan 2^n. Mengurutkan
  dari besar ke kecil membuat setiap blok berikutnya
  otomatis jatuh di batas yang sah.

--- summarization: 4 rute jadi 1 ---
  192.168.0.0/24   11000000101010000000000000000000
  192.168.1.0/24   11000000101010000000000100000000
  192.168.2.0/24   11000000101010000000001000000000
  192.168.3.0/24   11000000101010000000001100000000

  bit terdepan yang sama : 22
  ringkasan              : 192.168.0.0/22

  4 entri tabel rute -> 1 entri.
  Pada tabel rute internet yang berisi ratusan ribu entri,
  penghematan seperti ini menentukan apakah router sanggup.`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Di praktikum, setiap kelompok memakai satu router dengan dua sisi. Port ether1 meminta alamat lewat DHCP dari jaringan lab, dan balasan ping dari perangkat 192.168.100.9 menunjukkan jaringan lab ada di rentang 192.168.100.x. Port lokal memakai 192.168.30.0/24 untuk dua atau tiga laptop.

Secara VLSM, /24 untuk tiga laptop memang boros: /29 (6 host) sudah cukup. Tetapi LAN ini ada di balik NAT dan memakai alamat privat, jadi tidak ada yang dirugikan oleh sisa alamatnya. VLSM penting ketika ruang alamatnya **terbatas**, misalnya blok publik dari ISP atau jaringan bersama yang dibagi banyak pihak.

Yang tetap wajib adalah **tidak tumpang tindih**. Seandainya satu kelompok memilih 192.168.100.0/24 untuk LAN-nya, router akan melihat jaringan yang sama di dua port. Lalu lintas ke perangkat lab di 192.168.100.x akan dikirim ke LAN, sehingga gateway dan DNS lab tidak terjangkau. Memeriksa alamat yang diberikan ke ether1 sebelum memilih blok LAN adalah langkah perancangan yang paling murah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengalokasikan subnet VLSM dari kebutuhan terkecil lebih dulu.',
      kenapa: 'Blok berukuran 2 pangkat n harus dimulai pada alamat kelipatan 2 pangkat n. Kalau blok kecil dialokasikan lebih dulu, blok besar berikutnya tidak bisa mulai tepat setelahnya dan harus menunggu batas selaras berikutnya, sehingga alamat di antaranya hangus tanpa bisa dipakai siapa pun.',
      benar: 'Urutkan kebutuhan dari yang paling banyak host ke yang paling sedikit sebelum mengalokasikan, sesuai langkah yang ditulis di tugas.'
    },
    {
      salah: 'Memakai FLSM untuk jaringan dengan kebutuhan host yang sangat beragam.',
      kenapa: 'Semua subnet dipaksa mengikuti kebutuhan terbesar, sehingga segmen yang cuma butuh 2 host tetap mendapat jatah sebesar segmen yang butuh 100. Pada contoh di materi, satu blok /24 bahkan tidak cukup untuk lima segmen dengan FLSM, padahal dengan VLSM masih bersisa.',
      benar: 'Pakai VLSM kalau kebutuhan tiap segmen berbeda jauh. FLSM hanya masuk akal kalau semua segmen memang berukuran serupa.'
    },
    {
      salah: 'Meringkas beberapa jaringan yang tidak berurutan atau jumlahnya bukan pangkat dua.',
      kenapa: 'Ringkasan bekerja dengan mencari bit terdepan yang sama, sehingga blok gabungannya pasti mencakup seluruh rentang di antaranya. Meringkas jaringan yang tidak berurutan membuat ringkasan itu ikut mengklaim jaringan lain yang bukan miliknya, dan lalu lintas untuk jaringan itu akan salah arah.',
      benar: 'Pastikan jaringan yang diringkas berurutan, jumlahnya pangkat dua, dan blok gabungannya selaras pada batas ukurannya.'
    },
    {
      salah: 'Menghitung bit host dengan 2 pangkat n lebih besar sama dengan kebutuhan, tanpa mengurangi 2.',
      kenapa: 'Dua alamat dalam tiap subnet dipesan untuk network dan broadcast, sehingga syaratnya adalah 2 pangkat n dikurangi 2 lebih besar sama dengan kebutuhan. Melupakannya membuat subnet kurang satu ukuran, dan pada kebutuhan yang pas di batas seperti 62 host, hasilnya tidak muat.',
      benar: 'Pakai syarat 2 pangkat n dikurangi 2 lebih besar sama dengan jumlah host, persis seperti yang ditulis di langkah perancangan tugasmu.'
    }
  ],

  analogi: `Bayangkan membagi sebidang tanah untuk lima keluarga dengan kebutuhan berbeda.

**FLSM** adalah aturan *"semua kavling harus sama luas"*. Karena keluarga terbesar butuh 100 meter, **semua** kavling dibuat 128 meter — termasuk untuk keluarga yang cuma butuh 2 meter.

Hasilnya: tanahmu **habis sebelum semua keluarga kebagian**. Persis yang terjadi di contoh: satu /24 tidak cukup untuk lima segmen.

**VLSM** adalah *"kavling dibuat sesuai kebutuhan"*. Keluarga besar dapat kavling besar, yang kecil dapat kecil. Semua kebagian, dan masih bersisa.

Sekarang **kenapa harus dari besar dulu**. Ada aturan tata kota yang aneh tapi mengikat: **kavling 64 meter hanya boleh dimulai di patok kelipatan 64.** Tidak boleh di patok ke-4, tidak boleh di patok ke-32.

Kalau kamu memberikan kavling 4 meter lebih dulu di patok 0, maka kavling 64 meter berikutnya **tidak bisa mulai di patok 4** — ia harus menunggu patok 64. Tanah dari patok 4 sampai 63 **hangus**, tidak bisa dipakai siapa pun.

Tetapi kalau kamu mulai dari kavling terbesar, ujungnya **selalu jatuh tepat di patok yang sah** untuk kavling berikutnya. Tidak ada yang hangus.

Untuk **summarization**, bayangkan kantor pos. Alih-alih menghafal *"Jalan Melati 1, Jalan Melati 2, Jalan Melati 3, Jalan Melati 4 semuanya ke arah barat"*, petugas cukup menghafal **"seluruh Kompleks Melati ke arah barat"**.

Empat catatan jadi satu. Kalikan dengan ratusan ribu jalan di seluruh negeri, dan kamu mengerti kenapa tanpa peringkasan, **tidak ada petugas yang sanggup menghafalnya.**

Tetapi ada syaratnya: kompleks itu harus **benar-benar berdampingan**. Kalau Jalan Melati 3 ternyata di seberang kota, meringkasnya jadi "seluruh Kompleks Melati" akan **menyesatkan surat** yang seharusnya ke sana.`,

  latihan: [
    'Sebutkan empat langkah perancangan VLSM sesuai tugasmu, dan jelaskan kenapa langkah menyortir tidak boleh dilewati.',
    'Rancang VLSM dari blok 172.16.0.0/22 untuk kebutuhan: 300, 120, 60, 25, dan 2 host. Tuliskan prefix, network, dan broadcast tiap segmen.',
    'Hitung berapa alamat terbuang kalau kelima kebutuhan pada soal sebelumnya dikerjakan dengan FLSM. Bandingkan dengan hasil VLSM.',
    'Jelaskan aturan penyelarasan blok, lalu tunjukkan berapa alamat hangus kalau segmen 2 host dialokasikan sebelum segmen 100 host pada blok /24.',
    'Ringkas keempat jaringan berikut menjadi satu entri rute: 10.1.4.0/24, 10.1.5.0/24, 10.1.6.0/24, 10.1.7.0/24. Tunjukkan perhitungan binernya.',
    'Jelaskan kenapa 192.168.1.0/24 dan 192.168.3.0/24 tidak bisa diringkas menjadi satu entri tanpa ikut mengklaim jaringan lain.'
  ],
  kunci: [
    {
      petunjuk: 'Kebutuhan, urutan, bit, lalu alokasi.',
      jawab: `1. **Analisis kebutuhan**: daftar segmen dan jumlah host-nya.
2. **Sortir** dari yang terbesar ke yang terkecil.
3. **Tentukan bit host**: n terkecil dengan 2ⁿ − 2 ≥ kebutuhan.
4. **Alokasikan** berurutan dari yang terbesar.

Blok berukuran 2ⁿ harus mulai di kelipatan 2ⁿ. Kalau yang besar diletakkan dulu, blok berikutnya yang lebih kecil otomatis jatuh di batas yang benar. Kalau dibalik, muncul lubang di depan setiap blok besar, dan blok yang sebenarnya cukup bisa menjadi tidak muat.`
    },
    {
      petunjuk: 'Untuk 300 host, 2⁸ − 2 = 254 belum cukup. Naik satu bit.',
      jawab: `| Kebutuhan | Prefix | Network | Broadcast | Kapasitas |
|---|---|---|---|---|
| 300 | /23 | 172.16.0.0 | 172.16.1.255 | 510 |
| 120 | /25 | 172.16.2.0 | 172.16.2.127 | 126 |
| 60 | /26 | 172.16.2.128 | 172.16.2.191 | 62 |
| 25 | /27 | 172.16.2.192 | 172.16.2.223 | 30 |
| 2 | /30 | 172.16.2.224 | 172.16.2.227 | 2 |

Yang terpakai 512 + 128 + 64 + 32 + 4 = **740** dari 1.024. Sisanya **284** alamat untuk nanti.`
    },
    {
      petunjuk: 'FLSM memberi semua segmen ukuran yang dibutuhkan segmen terbesar.',
      jawab: `Semua segmen menjadi /23 dengan 510 host.

- Dibutuhkan 5 × 512 = **2.560** alamat, padahal /22 hanya punya 1.024. FLSM **tidak muat**: hanya dua segmen yang kebagian.
- Kalau dipaksakan dengan blok yang lebih besar, host yang terbuang 5 × 510 − 507 = **2.043**.
- Dengan VLSM: 730 − 507 = **223**.

Angka 507 adalah jumlah kebutuhannya: 300 + 120 + 60 + 25 + 2. Angka 730 adalah jumlah kapasitas kelima subnet VLSM.`
    },
    {
      petunjuk: 'Segmen 100 host butuh blok 128. Di alamat mana saja blok 128 boleh mulai?',
      jawab: `Blok 2ⁿ harus mulai di kelipatan 2ⁿ, supaya semua bit host-nya bisa bernilai 0 di alamat pertamanya.

Di blok /24, segmen 2 host memakai /30: alamat **0 sampai 3**. Segmen 100 host butuh /25 berukuran 128, yang hanya boleh mulai di 0 atau 128. Nol sudah terpakai, jadi ia mulai di **128**.

Alamat 4 sampai 127 terlewati: **124 alamat**. Alamat itu masih bisa dipakai segmen kecil lain, tetapi tidak lagi untuk segmen yang butuh /25.`
    },
    {
      petunjuk: 'Tulis 4, 5, 6, dan 7 dalam 8 bit. Sampai bit ke berapa keempatnya sama?',
      jawab: `- 4 = 000001**00**
- 5 = 000001**01**
- 6 = 000001**10**
- 7 = 000001**11**

Enam bit pertama sama. Ditambah 16 bit dari 10.1, jumlahnya 22. Ringkasannya **10.1.4.0/22**.

Pemeriksaan: /22 berisi empat blok /24, dan 4 adalah kelipatan 4. Jadi ringkasannya pas, tanpa mengklaim jaringan lain.`
    },
    {
      petunjuk: 'Cari bit yang sama pada 1 dan 3, lalu lihat jaringan apa saja yang ikut masuk.',
      jawab: `- 1 = 000000**01**
- 3 = 000000**11**

Yang sama hanya enam bit pertama, jadi ringkasannya **192.168.0.0/22**. Isinya 0, 1, 2, dan 3. Jaringan **0 dan 2** ikut diklaim.

Kalau keduanya milik orang lain, paket untuk mereka bisa tertarik ke router ini lalu hilang. Jadi biarkan dua entri terpisah.

Dua jaringan bersebelahan pun belum tentu bisa. 1 dan 2 tidak bisa menjadi /23, karena /23 harus mulai dari angka genap.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-analisis-paket',
  judul: 'Analisis Paket dengan Wireshark',
  kategori: 'jaringan-komputer',
  tag: ['Wireshark', 'packet capture', 'filter', 'TCP handshake', 'analisis jaringan'],
  ringkas: 'Melihat langsung isi lalu lintas jaringan, lapis demi lapis.',

  fungsi: `**Melihat langsung apa yang benar-benar dikirim jaringan — bukan menebak.**

Terpakai di:

- **Menelusuri masalah aplikasi** — apakah permintaannya benar-benar terkirim
- **Memahami protokol** — cara tercepat mempelajari protokol adalah melihatnya bekerja
- **Keamanan** — melihat data apa yang terkirim tanpa terenkripsi
- **Komputer Forensik** — tangkapan paket adalah bukti
- **Membuktikan letak masalah** — apakah di sisimu atau di sisi peladen

Yang paling meyakinkan untuk dilakukan sekali: **melihat sendiri kata sandi terkirim dalam bentuk teks polos lewat HTTP**.

Setelah melihatnya, kamu tidak akan pernah lagi menganggap HTTPS sebagai formalitas.

**Peringatan penting:** hanya tangkap paket di jaringan yang kamu miliki atau punya izin. Menyadap jaringan orang lain melanggar hukum.`,

  feynman: {
    inti: `Menganalisis paket seperti **membaca struk belanja**, bukan sekadar percaya pada kata "sudah dibayar". Struk memberi tahu siapa yang mencetaknya, kapan, dan untuk apa.

Saat ping mendapat balasan, pertanyaan pentingnya: **siapa yang membalas, dan apa isi balasannya?** Balasan dari tujuan berarti berhasil. Balasan berisi pesan galat dari perangkat lain di tengah jalan berarti paket ditolak di sana.

Bukti terkuat bahwa sebuah aturan bekerja adalah **catatan dari perangkat yang menjalankan aturan itu sendiri**, misalnya log atau penghitung paket, bukan hanya tampilan di sisi klien yang bisa gagal karena sebab lain.`,
    istilah: [
      { awam: 'struk', teknis: 'paket / header' },
      { awam: 'surat penolakan dari tengah jalan', teknis: 'ICMP Destination Unreachable' },
      { awam: 'ditolak oleh aturan', teknis: 'administratively prohibited' },
      { awam: 'sisa umur paket', teknis: 'TTL' },
      { awam: 'tidak ada balasan sama sekali', teknis: 'drop → request timed out' },
      { awam: 'catatan penjaga', teknis: 'log firewall + log prefix' }
    ],
    uji: [
      'Apa bedanya ping yang timeout dengan ping yang dibalas "host prohibited"?',
      'Kenapa TTL 62 pada balasan menunjukkan pengirimnya sekitar dua hop jauhnya?',
      'Kenapa log router lebih kuat sebagai bukti daripada screenshot browser?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menangkap dan menyaring paket, membaca isinya, dan memakainya untuk menelusuri masalah nyata.`,
    alat: [
      'Wireshark',
      'Jaringan milikmu sendiri atau laboratorium'
    ],
    langkah: [
      { judul: 'Pastikan kamu berhak menangkap',
        isi: `Tangkap hanya di jaringan pribadimu, laboratorium kampus dengan izin, atau lalu lintas komputermu sendiri.

Menangkap paket di jaringan publik atau milik orang lain **melanggar hukum**, dan tidak ada alasan akademis yang membenarkannya.` },
      { judul: 'Kurangi kebisingan dengan filter',
        isi: `Tanpa filter, kamu akan tenggelam dalam ribuan paket.

Filter yang paling sering dipakai:

- \`http\` atau \`dns\` — protokol tertentu
- \`ip.addr == 192.168.1.5\` — alamat tertentu
- \`tcp.port == 80\` — port tertentu
- gabungkan dengan \`and\` dan \`or\`` },
      { judul: 'Ikuti satu percakapan utuh',
        isi: `Klik kanan sebuah paket, pilih **Follow** lalu **TCP Stream**.

Kamu akan melihat seluruh percakapan sebagai teks berurutan — permintaan dan tanggapan lengkap.

Ini cara tercepat memahami protokol apa pun.` },
      { judul: 'Buktikan HTTP mengirim teks polos',
        isi: `Cari situs latihan berbasis HTTP, atau jalankan peladen HTTP lokalmu sendiri dengan formulir masuk.

Kirim nama pengguna dan kata sandi, lalu cari paketnya di Wireshark.

Kata sandinya **terbaca jelas**. Lakukan ini sekali; ia mengubah cara kamu memandang HTTPS selamanya.` },
      { judul: 'Bandingkan dengan HTTPS',
        isi: `Ulangi pada situs berbasis HTTPS. Sekarang isinya **acak**.

Yang masih terlihat: alamat IP tujuan dan nama domainnya lewat SNI. Jadi HTTPS menyembunyikan **isi**, bukan **kepada siapa** kamu terhubung.

Membedakan keduanya penting untuk memahami batas perlindungannya.` },
      { judul: 'Telusuri masalah nyata',
        isi: `Jalankan aplikasimu yang bermasalah sambil menangkap paket.

Pertanyaan yang bisa dijawab: apakah permintaannya benar-benar terkirim? apakah peladen menjawab? berapa lama jedanya? kode status apa yang dikembalikan?

Ini memisahkan masalah di sisimu dari masalah di sisi peladen — dan itu sering menghemat berjam-jam saling menyalahkan.` },
      { judul: 'Simpan tangkapan sebagai bukti',
        isi: `Simpan sebagai berkas \`.pcapng\`, lalu catat: kapan ditangkap, di antarmuka mana, dan filter apa yang dipakai.

Untuk keperluan forensik, hitung juga hash berkasnya — supaya bisa dibuktikan tidak berubah sejak ditangkap.

Ini menghubungkan langsung dengan chain of custody di Komputer Forensik.` }
    ],
    cek: [
      'Kamu bisa menyaring hanya lalu lintas satu alamat dan satu protokol',
      'Kamu sudah melihat sendiri kata sandi terkirim polos lewat HTTP',
      'Berkas tangkapanmu tersimpan beserta catatan waktu dan filternya'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa dibaca begitu',

  konsep: `
**Wireshark** adalah perangkat lunak **penganalisis protokol jaringan** yang paling banyak dipakai. Sifatnya **sumber terbuka**, dan tugasnya **merekam serta menganalisis lalu lintas data** yang lewat di jaringan secara langsung.

Cara kerjanya: **menangkap paket** yang lalu-lalang di antarmuka jaringan — WiFi atau Ethernet — lalu menampilkannya dalam bentuk yang **bisa dibaca manusia**.

**Tiga fungsi utamanya**

Tugas Wireshark milikmu menyebutkan tiganya:

- **Packet Capturing** — merekam aktivitas jaringan secara langsung, dimulai dengan menekan tombol Start dan memilih antarmuka.
- **Filtering** — memilih data tertentu dari ribuan paket yang masuk agar mudah dianalisis, misalnya mengetik \`tcp\` di kolom filter.
- **Deep Inspection** — melihat isi paket **berdasarkan lapisan OSI**.

Fungsi ketiga inilah yang membuat Wireshark begitu berguna untuk belajar: **model OSI yang tadinya abstrak menjadi terlihat.**

**Membaca satu paket per lapisan**

Tugasmu membedah Frame 20 dan menunjukkan polanya:

- **Layer 1 (Physical)** — nomor urut frame dan **ukuran paket**. Pada contohmu, 54 bytes atau 432 bits. Keterangan *"on wire"* dan *"captured"* yang sama besarnya menandakan paket tertangkap **utuh**.
- **Layer 2 (Data Link)** — **MAC Address** pengirim dan tujuan.
- **Layer 3 (Network)** — **IP Address** pengirim dan tujuan.
- **Layer 4 (Transport)** — **Port** dan protokolnya, misalnya TCP.

Perhatikan bahwa urutan pembacaan ini **persis kebalikan dari enkapsulasi**. Saat mengirim, header ditambahkan dari atas ke bawah; saat membaca di Wireshark, kamu membukanya dari luar ke dalam.

**Dua jenis filter yang harus dibedakan**

Ini yang paling sering membingungkan pemula:

- **Capture filter** — dipasang **sebelum** merekam. Paket yang tidak cocok **tidak pernah disimpan**. Sintaksnya BPF, misalnya \`port 80\`.
- **Display filter** — dipasang **sesudah** merekam. Semua paket tetap tersimpan, hanya tampilannya yang disaring. Sintaksnya berbeda, misalnya \`tcp.port == 80\`.

Perbedaannya menentukan. Kalau kamu memakai capture filter lalu ternyata butuh data lain, **datanya sudah hilang** dan harus merekam ulang. Karena itu untuk belajar, **rekam semuanya lalu saring saat menampilkan**.

**TCP three-way handshake**

Salah satu hal paling berguna yang bisa dilihat di Wireshark. Sebelum data mengalir, TCP membuka sambungan dengan tiga langkah:

- Klien mengirim **SYN**
- Server membalas **SYN, ACK**
- Klien mengirim **ACK**

Setelah itu barulah data dikirim. Menutupnya memakai **FIN** dan **ACK**.

Melihatnya langsung di Wireshark membuat gagasan *"TCP menjamin keandalan"* berubah dari kalimat hafalan menjadi sesuatu yang bisa diamati.

**Etika dan hukum**

Ini bukan catatan tambahan. Wireshark menangkap **lalu lintas milik orang lain** yang lewat di jaringan yang sama. Menyadap jaringan yang bukan milikmu atau tanpa izin **melanggar hukum**. Di Indonesia, sejak 2 Januari 2026 perbuatan itu dipidana menurut KUHP baru (UU 1/2023), yang mengambil alih sebagian pasal pidana dari UU ITE.

Rekam hanya di jaringan yang kamu miliki atau yang kamu punya izin tertulis untuk mengujinya. Ini penerapan langsung dari topik Etika di PTI.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Capture filter vs Display filter -- BEDA sintaks & waktu\n\n# CAPTURE filter (sebelum rekam, sintaks BPF)\n#   port 80\n#   host 192.168.1.10\n#   tcp and not port 22\n#   -> paket tak cocok TIDAK PERNAH disimpan\n\n# DISPLAY filter (sesudah rekam, sintaks Wireshark)\n#   tcp.port == 80\n#   ip.addr == 192.168.1.10\n#   http.request.method == "GET"\n#   -> semua tersimpan, cuma tampilannya disaring\n\n# Untuk belajar: rekam SEMUA, saring saat menampilkan.',
      penjelasan: `
Perhatikan bahwa **sintaksnya berbeda**, dan itu sumber kebingungan yang paling sering terjadi. Menuliskan \`tcp.port == 80\` di kolom capture filter akan ditolak, begitu pula \`port 80\` di kolom display filter.

Alasannya sejarah: capture filter memakai **BPF**, bahasa penyaring tingkat rendah yang berjalan di dalam sistem operasi sebelum paket sampai ke Wireshark. Display filter adalah bahasa milik Wireshark sendiri, yang jauh lebih kaya karena bekerja pada paket yang sudah dibedah.

Perbedaan **waktu** jauh lebih menentukan daripada perbedaan sintaks:

**Capture filter** membuang paket **selamanya**. Kalau kamu merekam dengan filter \`port 80\` lalu menyadari masalahnya ternyata di DNS, kamu **tidak bisa** memeriksanya — paket DNS-nya tidak pernah tersimpan. Satu-satunya jalan adalah merekam ulang, dan kejadian yang ingin kamu amati mungkin sudah lewat.

**Display filter** tidak membuang apa pun. Kamu bisa mengubahnya berkali-kali, mencoba sudut pandang berbeda, tanpa kehilangan data.

Jadi kapan capture filter tetap berguna? Ketika lalu lintasnya **sangat padat** dan kamu tahu persis apa yang dicari. Merekam seluruh lalu lintas jaringan kampus selama sepuluh menit bisa menghasilkan berkas berukuran gigabyte yang sulit dibuka.

Aturan praktisnya: **untuk belajar dan menelusuri masalah, rekam semuanya.** Pakai capture filter hanya kalau volume datanya benar-benar menjadi persoalan.

Satu hal lagi yang berguna: display filter bisa digabung dengan **and**, **or**, dan **not**, serta dibandingkan dengan operator seperti \`>=\`. Misalnya \`tcp.len > 0 and ip.addr == 192.168.1.10\` untuk melihat hanya paket yang benar-benar membawa data.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menirukan pembacaan paket seperti di Wireshark
# ============================================

# Satu frame hasil tangkapan, dibedah per lapisan
FRAME = {
    "nomor": 20,
    "waktu": 3.482917,
    "panjang_on_wire": 54,
    "panjang_captured": 54,
    "layer2": {"src_mac": "a4:5e:60:c1:22:31",
               "dst_mac": "e8:de:27:0f:9a:14",
               "type": "IPv4"},
    "layer3": {"src_ip": "192.168.1.5",
               "dst_ip": "203.0.113.10",
               "ttl": 64, "protocol": "TCP"},
    "layer4": {"src_port": 54321, "dst_port": 443,
               "flags": "SYN", "seq": 0, "window": 64240},
}

print("--- membedah Frame " + str(FRAME["nomor"]) + " ---")
print("")
print("  Layer 1 (Physical)")
print("    nomor urut  : " + str(FRAME["nomor"]))
print("    panjang     : " + str(FRAME["panjang_on_wire"]) + " bytes (" +
      str(FRAME["panjang_on_wire"] * 8) + " bits) on wire")
utuh = FRAME["panjang_on_wire"] == FRAME["panjang_captured"]
print("    captured    : " + str(FRAME["panjang_captured"]) + " bytes" +
      ("   -> tertangkap UTUH" if utuh else "   -> TERPOTONG"))

print("")
print("  Layer 2 (Data Link)  -- alamat MAC, berganti tiap lompatan")
print("    src MAC     : " + FRAME["layer2"]["src_mac"])
print("    dst MAC     : " + FRAME["layer2"]["dst_mac"])

print("")
print("  Layer 3 (Network)    -- alamat IP, TETAP sampai tujuan")
print("    src IP      : " + FRAME["layer3"]["src_ip"])
print("    dst IP      : " + FRAME["layer3"]["dst_ip"])
print("    TTL         : " + str(FRAME["layer3"]["ttl"]) +
      "   (berkurang 1 tiap router)")

print("")
print("  Layer 4 (Transport)  -- port menentukan APLIKASI mana")
print("    src port    : " + str(FRAME["layer4"]["src_port"]) +
      "   (acak, dipilih klien)")
print("    dst port    : " + str(FRAME["layer4"]["dst_port"]) +
      "     (HTTPS)")
print("    flags       : " + FRAME["layer4"]["flags"])


# ============================================
# TCP three-way handshake
# ============================================
print("")
print("--- TCP three-way handshake ---")
HANDSHAKE = [
    (1, "klien -> server", "SYN",      "seq=0",           "minta buka sambungan"),
    (2, "server -> klien", "SYN, ACK", "seq=0 ack=1",     "setuju, sekalian minta"),
    (3, "klien -> server", "ACK",      "seq=1 ack=1",     "setuju juga -- SIAP"),
    (4, "klien -> server", "PSH, ACK", "data 517 bytes",  "barulah data dikirim"),
]
for no, arah, flag, detail, arti in HANDSHAKE:
    print("  " + str(no) + ". " + arah.ljust(16) + flag.ljust(10) +
          detail.ljust(18) + arti)

print("")
print("  Tiga langkah pertama TIDAK membawa data sama sekali.")
print("  Itulah harga jaminan keandalan TCP -- dan alasan")
print("  UDP dipilih untuk panggilan video: ia tak sanggup")
print("  menunggu paket yang hilang dikirim ulang.")


# ============================================
# Port yang umum
# ============================================
print("")
print("--- port umum: dari port, tahu APLIKASI-nya ---")
PORT = [
    (20, 21, "FTP"), (22, 22, "SSH"), (25, 25, "SMTP"),
    (53, 53, "DNS"), (80, 80, "HTTP"), (443, 443, "HTTPS"),
    (3306, 3306, "MySQL"), (1521, 1521, "Oracle"),
]
for a, b, nama in PORT:
    label = str(a) if a == b else str(a) + "-" + str(b)
    print("  " + label.rjust(9) + "  " + nama)


# ============================================
# Display filter yang sering dipakai
# ============================================
print("")
print("--- display filter yang berguna ---")
FILTER = [
    ("tcp",                          "hanya paket TCP"),
    ("ip.addr == 192.168.1.10",      "dari ATAU ke alamat itu"),
    ("tcp.port == 443",              "lalu lintas HTTPS"),
    ("http.request.method == \"GET\"", "permintaan GET saja"),
    ("dns",                          "lalu lintas DNS"),
    ("tcp.flags.syn == 1 && tcp.flags.ack == 0",
                                     "hanya SYN awal -- pembuka sambungan"),
    ("tcp.analysis.retransmission",  "paket yang dikirim ulang"),
    ("frame.len > 1000",             "paket besar saja"),
]
for f, arti in FILTER:
    print("  " + f.ljust(42) + arti)

print("")
print("  CATATAN ETIKA: Wireshark menangkap lalu lintas milik")
print("  orang lain yang lewat di jaringan yang sama. Menyadap")
print("  jaringan tanpa izin melanggar hukum, di Indonesia")
print("  dipidana menurut KUHP baru yang berlaku sejak")
print("  2 Januari 2026 (sebelumnya UU ITE). Rekam hanya di")
print("  jaringan sendiri, atau yang kamu punya izin tertulis")
print("  untuk mengujinya.")`
  },

  output: `--- membedah Frame 20 ---

  Layer 1 (Physical)
    nomor urut  : 20
    panjang     : 54 bytes (432 bits) on wire
    captured    : 54 bytes   -> tertangkap UTUH

  Layer 2 (Data Link)  -- alamat MAC, berganti tiap lompatan
    src MAC     : a4:5e:60:c1:22:31
    dst MAC     : e8:de:27:0f:9a:14

  Layer 3 (Network)    -- alamat IP, TETAP sampai tujuan
    src IP      : 192.168.1.5
    dst IP      : 203.0.113.10
    TTL         : 64   (berkurang 1 tiap router)

  Layer 4 (Transport)  -- port menentukan APLIKASI mana
    src port    : 54321   (acak, dipilih klien)
    dst port    : 443     (HTTPS)
    flags       : SYN

--- TCP three-way handshake ---
  1. klien -> server SYN       seq=0             minta buka sambungan
  2. server -> klien SYN, ACK  seq=0 ack=1       setuju, sekalian minta
  3. klien -> server ACK       seq=1 ack=1       setuju juga -- SIAP
  4. klien -> server PSH, ACK  data 517 bytes    barulah data dikirim

  Tiga langkah pertama TIDAK membawa data sama sekali.
  Itulah harga jaminan keandalan TCP -- dan alasan
  UDP dipilih untuk panggilan video: ia tak sanggup
  menunggu paket yang hilang dikirim ulang.

--- port umum: dari port, tahu APLIKASI-nya ---
      20-21  FTP
         22  SSH
         25  SMTP
         53  DNS
         80  HTTP
        443  HTTPS
       3306  MySQL
       1521  Oracle

--- display filter yang berguna ---
  tcp                                       hanya paket TCP
  ip.addr == 192.168.1.10                   dari ATAU ke alamat itu
  tcp.port == 443                           lalu lintas HTTPS
  http.request.method == "GET"              permintaan GET saja
  dns                                       lalu lintas DNS
  tcp.flags.syn == 1 && tcp.flags.ack == 0  hanya SYN awal -- pembuka sambungan
  tcp.analysis.retransmission               paket yang dikirim ulang
  frame.len > 1000                          paket besar saja

  CATATAN ETIKA: Wireshark menangkap lalu lintas milik
  orang lain yang lewat di jaringan yang sama. Menyadap
  jaringan tanpa izin melanggar hukum, di Indonesia
  dipidana menurut KUHP baru yang berlaku sejak
  2 Januari 2026 (sebelumnya UU ITE). Rekam hanya di
  jaringan sendiri, atau yang kamu punya izin tertulis
  untuk mengujinya.`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Soal pertama Pertemuan 6 meminta ping ke 8.8.8.8, dan laporan menulis hasilnya "Reply". Screenshot terminalnya menunjukkan hal lain: setiap baris dibalas oleh **192.168.100.9**, bukan 8.8.8.8, dengan status **host prohibited** dan TTL 62. Pada Pertemuan 5 hasilnya sama: 43 terkirim, 0 diterima, 100% packet loss. Artinya ada perangkat lab, kemungkinan sekitar dua hop di atas router (TTL awal 64 dikurangi 2), yang menolak ICMP ke alamat itu dan mengirim surat penolakan. Pada saat yang sama, \`ping google.com\` dari router berhasil 20/20 dengan rata-rata 23 ms. Internetnya jalan, hanya ping ke 8.8.8.8 yang dilarang jaringan lab. Membaca kolom HOST dan STATUS mencegah salah kesimpulan seperti ini.

Untuk blokir HTTP, screenshot browsernya menunjukkan galat DNS (lihat topik model OSI). Bukti yang lebih kuat justru ada di log router: baris-baris berawalan \`No_HTTP forward: in:ether3 out:ether1\`. Log prefix yang kami isi membuat baris-baris itu langsung bisa dicari di antara 267 entri log, dan setiap baris memastikan paket port 80 dari LAN memang terkena aturan drop.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai sintaks display filter di kolom capture filter, atau sebaliknya.',
      kenapa: 'Keduanya bahasa yang berbeda: capture filter memakai BPF seperti port 80, sedangkan display filter memakai bahasa Wireshark seperti tcp.port == 80. Menukarnya membuat filter ditolak, dan pemula sering mengira Wireshark-nya yang bermasalah.',
      benar: 'Ingat bedanya dari titik pada nama field. Display filter memakai titik seperti tcp.port, capture filter tidak.'
    },
    {
      salah: 'Memasang capture filter yang sempit sejak awal saat menelusuri masalah.',
      kenapa: 'Paket yang tidak cocok tidak pernah disimpan, sehingga ketika ternyata masalahnya di protokol lain, datanya sudah hilang dan harus merekam ulang. Kejadian yang ingin diamati mungkin sudah lewat dan sulit diulang.',
      benar: 'Rekam semuanya, lalu saring dengan display filter yang bisa diubah berkali-kali. Pakai capture filter hanya kalau volume datanya benar-benar jadi persoalan.'
    },
    {
      salah: 'Menyadap jaringan publik atau jaringan orang lain untuk latihan.',
      kenapa: 'Wireshark menangkap lalu lintas milik semua orang di jaringan yang sama, termasuk data pribadi mereka. Melakukannya tanpa izin melanggar hukum (di Indonesia kini KUHP baru, sebelumnya UU ITE), dan tidak ada pembenaran berupa niat belajar.',
      benar: 'Rekam hanya di jaringan milikmu sendiri, atau di jaringan uji dengan izin tertulis. Untuk latihan, tersedia berkas rekaman contoh yang bisa diunduh resmi.'
    },
    {
      salah: 'Mengira bisa membaca isi lalu lintas HTTPS dari hasil rekaman biasa.',
      kenapa: 'HTTPS mengenkripsi muatannya, sehingga yang terlihat cuma header lapisan bawah seperti alamat IP dan port. Isi percakapannya berupa data acak. Salah paham ini membuat orang mengira rekamannya rusak atau Wireshark-nya salah pakai.',
      benar: 'Pahami bahwa yang terlihat pada HTTPS hanya metadata, bukan isinya. Inilah persis jaminan yang dijelaskan di topik Internet & Teknologi Web pada PTI.'
    }
  ],

  analogi: `Bayangkan kamu berdiri di gerbang tol dan mencatat setiap kendaraan yang lewat.

**Packet capturing** adalah **mulai mencatat**. Ribuan kendaraan lewat, dan kamu mencatat semuanya.

**Filtering** adalah *"tolong hanya tunjukkan truk"*. Dan di sinilah bedanya dua jenis filter:

- **Capture filter** — kamu berkata kepada petugas *"jangan catat apa pun selain truk"*. Hemat kertas. Tetapi kalau besok ternyata kamu perlu tahu soal bus, **catatannya tidak pernah ada**.
- **Display filter** — kamu mencatat semuanya, lalu memakai stabilo untuk menyorot truk. Besok kamu bisa menyorot bus, lalu motor, tanpa kehilangan apa pun.

**Deep inspection** adalah membuka satu kendaraan dan memeriksanya berlapis:

- **Lapisan 1** — seberapa besar kendaraannya, apakah utuh
- **Lapisan 2** — **siapa sopirnya sekarang**. Berganti di setiap pos.
- **Lapisan 3** — **alamat tujuan di surat jalan**. Tidak pernah berubah.
- **Lapisan 4** — **pintu nomor berapa** di gedung tujuan. Itulah port.

**TCP three-way handshake** adalah **percakapan sebelum kiriman**:

- *"Halo, saya mau kirim barang."* — SYN
- *"Silakan, saya siap menerima. Saya juga mau kirim balasan."* — SYN, ACK
- *"Baik, saya juga siap menerima balasanmu."* — ACK

Baru setelah itu barangnya berangkat. **Tiga percakapan, nol barang.** Itulah harga kepastian.

Dan itu pula alasan **panggilan video memilih UDP**: kalau satu potongan gambar hilang, TCP menahan semua potongan sesudahnya sampai yang hilang dikirim ulang, dan percakapannya tersendat. Lebih baik ada satu-dua potongan yang hilang.

Terakhir, dan ini bukan sekadar catatan kaki: **kendaraan yang lewat gerbang itu bukan milikmu.** Mencatat lalu lintas jalan umum tanpa izin, lalu membuka isi muatannya, adalah hal yang jelas melanggar — betapa pun menariknya isinya.`,

  latihan: [
    'Sebutkan tiga fungsi utama Wireshark menurut tugasmu, dan jelaskan apa yang dilakukan masing-masing.',
    'Jelaskan informasi apa yang bisa dibaca pada Layer 1, 2, 3, dan 4 saat membedah sebuah frame di Wireshark.',
    'Jelaskan perbedaan capture filter dan display filter dari segi sintaks dan waktu penerapannya. Mana yang sebaiknya dipakai untuk menelusuri masalah, dan kenapa?',
    'Tuliskan display filter untuk: hanya lalu lintas DNS, hanya paket ke alamat 10.0.0.5, dan hanya paket SYN pembuka sambungan.',
    'Jelaskan tiga langkah TCP three-way handshake beserta flag di tiap langkah, lalu jelaskan kenapa panggilan video sering memilih UDP.',
    'Jelaskan kenapa isi lalu lintas HTTPS tidak bisa dibaca dari hasil rekaman biasa, dan informasi apa yang tetap terlihat.'
  ],
  kunci: [
    {
      petunjuk: 'Menangkap, memilih, lalu membedah.',
      jawab: `- **Packet capturing**: merekam paket yang lewat di antarmuka yang dipilih, secara langsung.
- **Filtering**: menampilkan hanya yang dicari, misalnya \`tcp\`, dari ribuan paket.
- **Deep inspection**: membuka satu paket dan membaca isinya lapis demi lapis.

Urutannya juga urutan kerjanya: rekam, saring, lalu bedah satu paket yang menarik.`
    },
    {
      petunjuk: 'Cocokkan dengan empat baris teratas di panel tengah Wireshark.',
      jawab: `| Lapisan | Yang terbaca |
|---|---|
| 1 | nomor frame, waktu, ukuran, terpotong atau tidak |
| 2 | MAC asal dan tujuan, jenis isinya (IPv4 atau IPv6) |
| 3 | IP asal dan tujuan, TTL, protokol berikutnya |
| 4 | port asal dan tujuan, nomor urut, flag TCP, ukuran jendela |

Baris pertama sebenarnya catatan Wireshark tentang tangkapannya, bukan isi yang dikirim. Sinyal listriknya sendiri tidak terlihat.`
    },
    {
      petunjuk: 'Kapan paket yang tidak cocok dibuang: sebelum disimpan, atau hanya disembunyikan?',
      jawab: `| Hal | Capture filter | Display filter |
|---|---|---|
| Diterapkan | sebelum merekam | sesudah, bisa diganti kapan saja |
| Yang tidak cocok | tidak pernah disimpan | hanya disembunyikan |
| Contoh | \`tcp port 80\` | \`tcp.port == 80\` |

Untuk menelusuri masalah, pakai **display filter**. Kamu belum tahu penyebabnya, jadi jangan buang bukti. Masalah "web lambat" sering ternyata ada di DNS, yang tidak akan terekam dengan capture filter \`port 80\`.

Capture filter berguna di jaringan yang sangat ramai, ketika rekamannya terlalu besar, atau ketika lalu lintas lain memang tidak boleh kamu simpan.`
    },
    {
      petunjuk: 'Untuk "ke alamat", pakai tujuan saja. Untuk SYN pembuka, singkirkan yang juga membawa ACK.',
      jawab: `- DNS: \`dns\`
- Ke alamat 10.0.0.5: \`ip.dst == 10.0.0.5\`
- SYN pembuka: \`tcp.flags.syn == 1 && tcp.flags.ack == 0\`

\`ip.addr == 10.0.0.5\` akan menampilkan dua arah, jadi tidak sesuai permintaan soal. Tanpa syarat ACK, balasan SYN-ACK dari server ikut muncul.`
    },
    {
      petunjuk: 'Dua arah sama-sama harus menyatakan nomor awalnya, dan sama-sama harus dikonfirmasi.',
      jawab: `1. Klien ke server: **SYN**, "aku mulai dari nomor x"
2. Server ke klien: **SYN, ACK**, "kuterima, aku mulai dari nomor y"
3. Klien ke server: **ACK**, "kuterima"

Sebelum klien boleh mengirim data, ia menunggu **satu** kali bolak-balik.

Panggilan video memilih UDP terutama bukan karena handshake itu, yang hanya terjadi sekali di awal. Alasannya, TCP mengirim ulang paket yang hilang dan **menahan semua paket sesudahnya**. Gambar yang datang terlambat sudah tidak berguna, jadi lebih baik dilewati.`
    },
    {
      petunjuk: 'Bagian mana yang dienkripsi TLS, dan bagian mana yang harus tetap terbaca oleh router?',
      jawab: `TLS mengenkripsi isi dengan kunci sesi yang disepakati kedua ujung. Kuncinya tidak pernah dikirim lewat jaringan, jadi orang yang hanya merekam tidak bisa membukanya.

**Tetap terlihat**

- alamat IP dan port kedua pihak
- waktu, jumlah, dan ukuran paketnya
- nama domainnya, biasanya, dari SNI di awal sambungan dan dari permintaan DNS yang tidak dienkripsi

**Tidak terlihat**: alamat halaman lengkap, isi formulir, cookie, dan isi halamannya.

Untuk belajar, kamu bisa membuka lalu lintas perambanmu **sendiri** dengan menyetel \`SSLKEYLOGFILE\`, lalu memberikan berkasnya ke Wireshark. Hapus berkas itu setelah selesai.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari berkas praktikum sendiri (satu topik di bawah).

   Sumbernya laporan "Semester Empat/Praktikum Jarkom" pertemuan
   2, 5, dan 6: identity dan user, DHCP server dan client, NAT
   masquerade beserta lima aksi NAT, lalu filter rules untuk
   HTTP, ping, dan Winbox. Nama anggota kelompok dan kata sandi
   yang tertulis di laporan sengaja tidak dipakai.

   RouterOS tidak bisa dijalankan di komputer ini, jadi
   mekanismenya DIMODELKAN dengan Python dan keluarannya berasal
   dari model itu. Daftar policy grup user bawaan diambil dari
   dokumentasi resmi RouterOS (help.mikrotik.com, halaman User).
   Alamat 203.0.113.x dan 198.51.100.x adalah blok dokumentasi
   RFC 5737.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'jarkom-switching',
  judul: 'Multiplexing, Circuit & Packet Switching',
  kategori: 'jaringan-komputer',
  tag: [
    'multiplexing',
    'FDM',
    'TDM',
    'WDM',
    'CDM',
    'circuit switching',
    'packet switching',
    'virtual circuit',
    'frame relay',
    'ATM',
    'MPLS',
    'store and forward'
  ],
  ringkas: 'Berbagi satu jalur untuk banyak percakapan: membagi frekuensi, waktu, atau paket, dan harga dari tiap pilihan.',
  fungsi: `**Tidak mungkin menarik satu kabel untuk setiap pasang orang di dunia. Jadi jalurnya harus dibagi, dan cara membaginya menentukan sifat jaringannya.**

Terpakai di:

- **Internet** — packet switching adalah alasan internet murah dan bisa dipakai bersama
- **Serat optik** — satu helai membawa puluhan warna cahaya sekaligus
- **Seluler** — tiap generasi punya cara membagi udara yang berbeda
- **Memahami kemacetan** — paket mengantre, dan antrean itulah yang kamu rasakan sebagai lambat`,
  feynman: {
    inti: `Satu jembatan, banyak orang ingin lewat.

**FDM**: jembatannya dibagi menjadi beberapa lajur. Semua berjalan bersamaan di lajur masing-masing.
**TDM**: jembatannya satu lajur, dipakai bergiliran. Setiap orang mendapat satu detik.
**TDM statistik**: giliran hanya diberikan kepada yang memang mau lewat.

**Circuit switching**: kamu memesan satu lajur sepanjang perjalanan. Pasti lancar, tetapi lajurnya kosong saat kamu berhenti makan.
**Packet switching**: barangmu dibagi ke banyak mobil kecil yang bercampur dengan mobil orang lain. Jalannya terpakai penuh. Kadang macet.`,
    istilah: [
      {
        awam: 'lajur masing-masing',
        teknis: 'FDM'
      },
      {
        awam: 'bergiliran waktu',
        teknis: 'TDM'
      },
      {
        awam: 'lajur berwarna cahaya',
        teknis: 'WDM'
      },
      {
        awam: 'giliran untuk yang butuh saja',
        teknis: 'multiplexing statistik'
      },
      {
        awam: 'memesan lajur sepanjang jalan',
        teknis: 'circuit switching'
      },
      {
        awam: 'barang dibagi ke mobil kecil',
        teknis: 'packet switching'
      },
      {
        awam: 'rute tetap tetapi lajurnya dipakai bersama',
        teknis: 'virtual circuit'
      }
    ],
    uji: [
      'Kenapa telepon lama terasa stabil, tetapi mahal?',
      'Apa yang terjadi kalau semua pengguna internet aktif bersamaan?',
      'Apa yang harus dilakukan router sebelum meneruskan paket di store-and-forward?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung waktu kirim untuk circuit dan packet switching, dan menjelaskan kenapa memecah pesan membuatnya lebih cepat.',
    alat: [
      'Python 3',
      'Kertas untuk diagram waktu'
    ],
    langkah: [
      {
        judul: 'Gambar diagram waktunya',
        isi: 'Tiga jalur, dua router. Sumbu tegaknya waktu.'
      },
      {
        judul: 'Kirim pesan utuh',
        isi: 'Setiap router harus menerima seluruhnya sebelum meneruskan. Waktunya dikali tiga.'
      },
      {
        judul: 'Pecah menjadi dua paket',
        isi: 'Saat paket pertama di jalur kedua, paket kedua sudah berjalan di jalur pertama.'
      },
      {
        judul: 'Hitung untuk banyak paket',
        isi: 'Waktunya (P + jalur − 1) × waktu satu paket.'
      },
      {
        judul: 'Tambahkan kepala paket',
        isi: 'Paket yang terlalu kecil menjadi boros. Cari ukuran terbaiknya di program.'
      },
      {
        judul: 'Hitung peluang macet',
        isi: '35 pengguna, masing-masing aktif 10 persen waktu, di jalur yang muat 10 orang.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan kenapa 1.000 paket lebih cepat daripada satu pesan utuh',
      'Kamu bisa menyebut keempat jenis penundaan',
      'Kamu bisa menempatkan frame relay, ATM, dan MPLS di antara circuit dan packet'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Cara membagi satu media**

| Cara | Dibagi menurut | Contoh |
|---|---|---|
| FDM | frekuensi | radio FM, TV kabel |
| WDM | panjang gelombang cahaya | serat optik antarkota |
| TDM sinkron | giliran waktu yang tetap | jalur telepon T1 dan E1 |
| TDM statistik | giliran sesuai kebutuhan | paket di router |
| CDM | kode yang berbeda | seluler 3G, GPS |
| OFDM | banyak frekuensi sempit yang saling tegak lurus | Wi-Fi, 4G, 5G |

Di FDM ada **celah pengaman** di antara kanal supaya tidak saling mengganggu. Di TDM sinkron, giliran milik pengguna yang diam **tetap terbuang**.

E1 berisi 32 kanal × 64 kbps = 2,048 Mbps. Angka 64 kbps berasal dari suara: 8.000 cuplikan per detik × 8 bit.

**Circuit, paket, dan di antaranya**

| Hal | Circuit switching | Datagram | Virtual circuit |
|---|---|---|---|
| Persiapan | perlu | tidak | perlu |
| Rute | tetap | boleh berbeda tiap paket | tetap |
| Kapasitas | dipesan | dipakai bersama | dipakai bersama, bisa dipesan sebagian |
| Urutan tiba | terjaga | bisa tertukar | terjaga |
| Kalau satu router mati | sambungan putus | dicari jalan lain | sambungan putus |
| Contoh | telepon lama | IP | frame relay, ATM, MPLS |

**Empat penundaan di setiap router**

| Penundaan | Penyebab | Rumus |
|---|---|---|
| Pemrosesan | membaca kepala paket | sangat kecil |
| Antrean | menunggu giliran | bergantung kepadatan |
| Transmisi | mendorong semua bit ke jalur | L / R |
| Rambat | perjalanan sinyal | jarak / kecepatan |

Transmisi dan rambat sering tertukar. **Transmisi** bergantung pada ukuran paket dan kecepatan jalur. **Rambat** hanya bergantung pada jarak. Memperbesar jalur ke 10 Gbps tidak membuat server di benua lain lebih dekat.

**Waktu kirim lewat K jalur**

- Pesan utuh: K × L / R
- Dipecah menjadi P paket: (P + K − 1) × (L / P) / R
- Circuit: persiapan + L / R, dengan R hanya bagian yang dipesan

**Teknologi WAN**

| Teknologi | Satuan | Ciri |
|---|---|---|
| X.25 | paket | memeriksa galat di setiap titik, lambat, sudah ditinggalkan |
| Frame relay | frame, panjang berubah | pemeriksaan diserahkan ke ujung, ada CIR (kecepatan yang dijanjikan) |
| ATM | **sel 53 byte** | ukurannya tetap: 5 byte kepala, 48 byte isi |
| MPLS | paket IP diberi label | router tengah cukup membaca label |

ATM memilih sel kecil supaya suara tidak menunggu lama di belakang paket data yang besar. Harganya, 5 dari 53 byte, atau 9,4 persen, habis untuk kepala. Frame relay dan ATM sudah jarang dipasang baru. Gagasan virtual circuit-nya hidup terus di MPLS.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def tdm(sumber, slot, statistik):
    sumber, hasil = [list(s) for s in sumber], []
    while any(sumber) and len(hasil) < slot:
        for s in sumber:
            if s: hasil.append(s.pop(0))
            elif not statistik: hasil.append("-")
    return "".join(hasil)

s = ["AAAA", "B", "CC"]
print("sinkron  :", tdm(s, 99, False))
print("statistik:", tdm(s, 99, True))`,
      penjelasan: `Di TDM sinkron, giliran B tetap ada walaupun B sudah diam. Tanda \`-\` adalah kapasitas yang terbuang: 5 dari 12 giliran.

Di TDM statistik tidak ada yang terbuang. Tetapi sekarang penerima tidak bisa menebak pemilik data dari urutannya. Setiap potongan harus membawa **alamat**. Itulah asal mula kepala paket.`
    },
    {
      bahasa: 'python',
      kode: `def penundaan(L_bit, R_bps, jarak_km):
    return L_bit / R_bps * 1000, jarak_km / 200_000 * 1000      # cahaya di serat: 200.000 km/detik

for nama, R, km in (("10 Mbps, 1 km", 10e6, 1), ("10 Gbps, 1 km", 10e9, 1),
                    ("10 Mbps, 10.000 km", 10e6, 10_000), ("10 Gbps, 10.000 km", 10e9, 10_000)):
    t, r = penundaan(12000, R, km)
    print(f"{nama:<20} transmisi {t:>7.4f} ms, rambat {r:>7.3f} ms")`,
      penjelasan: `Baris terakhir penting. Untuk jarak 10.000 km, menaikkan kecepatan seribu kali hampir tidak mengubah penundaan satu paket. Sekitar 50 ms satu arah adalah batas fisika.

Karena itu layanan besar mendekatkan isinya lewat CDN, bukan sekadar memperbesar jalur.`
    }
  ],
  kode: {
    python: String.raw`from math import comb

def pesan_utuh(L, R, K):            return K * L / R
def paket(L, R, K, P, kepala=0):    return (P + K - 1) * (L / P + kepala) / R
def sirkuit(L, R, bagian, siap):    return siap + L / (R / bagian)

L, R, K = 8_000_000, 2_000_000, 3        # 8 Mbit, 2 Mbps, tiga jalur
print("Mengirim 8 Mbit lewat 3 jalur 2 Mbps")
print(f"  pesan utuh              {pesan_utuh(L, R, K):>7.3f} detik")
print(f"  1.000 paket             {paket(L, R, K, 1000):>7.3f} detik")
print(f"  sirkuit, 1 dari 8 slot  {sirkuit(L, R, 8, 0.5):>7.3f} detik (persiapan 0,5)")

print("\nTiap paket membawa kepala 40 byte: berapa pecahan terbaik?")
for P in (1, 10, 100, 224, 1000, 10000):
    print(f"  {P:>6} paket, isi {L / P / 8:>9.0f} byte: {paket(L, R, K, P, 320):>7.3f} detik")
terbaik = min(range(1, 20000), key=lambda P: paket(L, R, K, P, 320))
print("  terbaik:", terbaik, "paket")

print("\nJalur 1 Mbps, tiap pengguna butuh 100 kbps saat aktif, dan aktif 10% waktu")
print("  sirkuit: tepat 10 pengguna")
def macet(n, muat=10, p=0.1):
    return sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(muat + 1, n + 1))
for n in (10, 35, 60, 100):
    print(f"  paket, {n:>3} pengguna: peluang lebih dari 10 aktif = {macet(n):.4%}")`
  },
  output: `Mengirim 8 Mbit lewat 3 jalur 2 Mbps
  pesan utuh               12.000 detik
  1.000 paket               4.008 detik
  sirkuit, 1 dari 8 slot   32.500 detik (persiapan 0,5)

Tiap paket membawa kepala 40 byte: berapa pecahan terbaik?
       1 paket, isi   1000000 byte:  12.000 detik
      10 paket, isi    100000 byte:   4.802 detik
     100 paket, isi     10000 byte:   4.096 detik
     224 paket, isi      4464 byte:   4.072 detik
    1000 paket, isi      1000 byte:   4.168 detik
   10000 paket, isi       100 byte:   5.601 detik
  terbaik: 224 paket

Jalur 1 Mbps, tiap pengguna butuh 100 kbps saat aktif, dan aktif 10% waktu
  sirkuit: tepat 10 pengguna
  paket,  10 pengguna: peluang lebih dari 10 aktif = 0.0000%
  paket,  35 pengguna: peluang lebih dari 10 aktif = 0.0424%
  paket,  60 pengguna: peluang lebih dari 10 aktif = 3.4209%
  paket, 100 pengguna: peluang lebih dari 10 aktif = 41.6844%`,
  proyek: [
    {
      nama: 'Dua belas detik menjadi empat (percobaan untuk catatan ini)',
      isi: `Mengirim 8 Mbit lewat tiga jalur butuh **12 detik** kalau pesannya utuh, karena setiap router menunggu seluruh isinya. Dipecah menjadi 1.000 paket, waktunya **4,008 detik**, hampir sama dengan melewati satu jalur saja.

Tetapi memecah terus tidak selalu lebih baik. Dengan kepala 40 byte di setiap paket, pecahan terbaiknya **224 paket**. Kalau dipaksa menjadi 10.000 paket, waktunya naik lagi ke 5,601 detik, karena yang dikirim makin banyak berupa alamat.

Bagian terakhir menjelaskan kenapa internet murah. Jalur yang hanya muat 10 pengguna di circuit switching bisa dipakai 35 orang, dengan peluang kelebihan beban hanya sekitar 0,04 persen. Pada 100 pengguna, peluangnya melonjak menjadi sekitar 42 persen. Itulah internet yang melambat di jam sibuk.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyamakan penundaan transmisi dengan penundaan rambat.',
      kenapa: 'Yang pertama bergantung pada ukuran paket dan kecepatan jalur, yang kedua hanya pada jarak.',
      benar: 'Transmisi L / R, rambat jarak / kecepatan sinyal.'
    },
    {
      salah: 'Mengira packet switching selalu lebih baik.',
      kenapa: 'Kalau semua orang aktif terus-menerus, multiplexing statistik tidak menghemat apa pun, dan antreannya memanjang.',
      benar: 'Packet switching unggul untuk pemakaian yang naik turun.'
    },
    {
      salah: 'Memecah paket sekecil mungkin.',
      kenapa: 'Setiap paket membawa kepala. Paket yang isinya lebih kecil daripada kepalanya lebih banyak mengirim alamat daripada data.',
      benar: 'Cari ukuran tengahnya. Ethernet memakai 1.500 byte.'
    },
    {
      salah: 'Mengira virtual circuit sama dengan circuit.',
      kenapa: 'Rutenya tetap, tetapi jalurnya tetap dipakai bersama, dan paketnya masih bisa mengantre.',
      benar: 'Yang dipesan adalah rutenya, belum tentu kapasitasnya.'
    }
  ],
  analogi: `Pindahan ke kota lain.

**Circuit**: menyewa satu jalan tol kosong selama sehari. Cepat dan pasti, tetapi mahal, dan jalannya kosong saat kamu istirahat.
**Datagram**: mengirim barang lewat banyak kurir. Masing-masing memilih jalan sendiri. Ada yang tiba duluan, jadi kotaknya harus dinomori.
**Virtual circuit**: semua truk mengikuti rute yang sama yang sudah ditentukan, tetapi jalannya tetap dipakai kendaraan lain.`,
  latihan: [
    'Pesan 12 Mbit dikirim lewat 4 jalur masing-masing 3 Mbps. Hitung waktunya kalau utuh, dan kalau dipecah menjadi 500 paket. Abaikan kepala dan rambat.',
    'Empat sumber masing-masing 100 kbps digabung dengan TDM sinkron, 1 bit per giliran, ditambah 1 bit penanda per putaran. Berapa kecepatan jalur keluarnya?',
    'Sebuah jalur FDM lebarnya 1 MHz. Tiap kanal butuh 90 kHz dengan celah pengaman 10 kHz di antaranya. Berapa kanal yang muat?',
    'Satu paket IP 1.500 byte dikirim lewat ATM dengan tambahan 8 byte di belakangnya. Berapa sel yang dibutuhkan, dan berapa persen yang benar-benar isi?',
    'Untuk tiap kebutuhan, pilih circuit, datagram, atau virtual circuit, dan beri alasan: menjelajah web, panggilan darurat, menghubungkan 20 cabang bank.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung waktu satu paket dulu, baru pakai (P + K − 1).',
      jawab: `**Utuh**: 4 × 12 / 3 = **16 detik**.

**500 paket**: tiap paket 24.000 bit, jadi 24.000 / 3.000.000 = 8 ms. Waktunya (500 + 4 − 1) × 8 ms = **4,024 detik**.`
    },
    {
      petunjuk: 'Dalam satu putaran, berapa bit yang keluar? Berapa putaran per detik?',
      jawab: `Satu putaran: 4 bit data + 1 bit penanda = 5 bit. Tiap sumber menyumbang 1 bit per putaran, jadi ada 100.000 putaran per detik.

Jalur keluarnya 5 × 100.000 = **500 kbps**. Dari angka itu, 20 persen habis untuk penanda.`
    },
    {
      petunjuk: 'Celah hanya ada di **antara** kanal, jadi jumlahnya satu lebih sedikit.',
      jawab: `N × 90 + (N − 1) × 10 ≤ 1.000, jadi 100 N ≤ 1.010 dan N = **10 kanal**.

Pemeriksaan: 10 × 90 + 9 × 10 = 990 kHz. Sisa 10 kHz tidak cukup untuk kanal lagi.`
    },
    {
      petunjuk: 'Satu sel membawa 48 byte isi, dan sel terakhir diisi penuh dengan pengisi.',
      jawab: `Yang dikirim 1.500 + 8 = 1.508 byte. 1.508 / 48 = 31,4, jadi **32 sel**.

Di jalur: 32 × 53 = 1.696 byte. Bagian isinya 1.500 / 1.696 = **88,4 persen**. Hampir 12 persen hilang untuk kepala dan pengisi.`
    },
    {
      petunjuk: 'Tanyakan apakah lalu lintasnya naik turun, dan seburuk apa akibatnya kalau tertunda.',
      jawab: `- **Menjelajah web**: **datagram**. Pemakaiannya melonjak sesaat lalu diam, dan tidak perlu persiapan.
- **Panggilan darurat**: secara prinsip **circuit**, karena kapasitasnya terjamin selama panggilan. Jaringan modern memakai paket yang diberi prioritas tertinggi dan kapasitas cadangan.
- **20 cabang bank**: **virtual circuit**, misalnya MPLS. Rutenya tetap, mutunya bisa dijanjikan, dan tidak perlu menyewa jalur fisik di antara semua cabang. Datanya tetap harus dienkripsi, karena MPLS sendiri tidak mengenkripsi.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-mikrotik',
  judul: 'Router MikroTik: User, DHCP, NAT & Firewall',
  kategori: 'jaringan-komputer',
  tag: ['MikroTik', 'RouterOS', 'Winbox', 'DHCP', 'NAT', 'masquerade', 'firewall', 'filter rules'],
  ringkas: 'Empat hal yang membuat satu router kecil menyambungkan satu ruangan laptop ke internet dengan aman — dan dua aturan firewall praktikum yang ternyata memblokir lebih banyak, atau lebih sedikit, dari yang dimaksud.',

  fungsi: `**Memahami apa yang sebenarnya dikerjakan router saat kamu mengklik DHCP Setup, menambah aturan NAT, dan menulis filter rules di Winbox — supaya konfigurasinya bisa dijelaskan dan diperbaiki, bukan cuma diulang dari modul.**

Topik-topik sebelumnya membahas alamat IP di atas kertas: subnetting, VLSM, dan paket yang lewat di Wireshark. Di Praktikum Jaringan Komputer semester 4, semuanya dipasang di router sungguhan: MikroTik dengan RouterOS.

Terpakai di:

- **Jaringan kantor, sekolah, dan warnet** — satu router yang membagikan alamat dan berbagi satu sambungan internet
- **Keamanan perangkat jaringan** — siapa yang boleh masuk ke router, dan dari mana
- **Server di jaringan lokal** — CCTV atau situs yang harus bisa dibuka dari internet lewat port forwarding
- **Mencari masalah** — kenapa laptop dapat alamat 169.254, kenapa ping ke router tidak dibalas, kenapa situs tertentu tidak terbuka

Yang paling penting dipahami: **router bekerja dengan tabel dan urutan.** DHCP mencatat siapa memakai alamat apa, NAT mencatat koneksi siapa yang sedang berjalan, dan firewall membaca aturan dari atas ke bawah lalu berhenti di aturan pertama yang cocok.`,

  feynman: {
    inti: `Router MikroTik seperti **satpam di gerbang kompleks** yang membawa buku aturan. Buku itu dibaca **dari atas ke bawah**, dan aturan pertama yang cocok langsung dijalankan.

Ada tiga pintu yang dijaga terpisah: tamu yang **mau menemui satpam sendiri** (chain input), tamu yang **hanya lewat** menuju rumah warga (forward), dan satpam yang **keluar** mengirim sesuatu (output). Memblokir orang lewat tidak otomatis memblokir orang yang mengetuk pos satpam.

Satpam juga punya ingatan yang perlu dijaga: **catatan kejadian** (log) yang hanya berguna bila jamnya benar, dan **salinan buku aturan** (backup) supaya bisa dipulihkan setelah reset.`,
    istilah: [
      { awam: 'buku aturan satpam', teknis: 'firewall filter rules' },
      { awam: 'tamu untuk satpam sendiri', teknis: 'chain input' },
      { awam: 'tamu yang lewat', teknis: 'chain forward' },
      { awam: 'mengganti alamat pengirim', teknis: 'NAT masquerade (srcnat)' },
      { awam: 'hak sesuai jabatan', teknis: 'user group dan policy' },
      { awam: 'salinan buku aturan', teknis: 'backup biner / export teks' }
    ],
    uji: [
      'Kenapa blokir ping ke router memakai chain input, sedangkan blokir HTTP klien memakai chain forward?',
      'Apa risiko input dari port internet yang dibiarkan terbuka setelah reset tanpa konfigurasi bawaan?',
      'Apa bedanya berkas .backup dengan hasil /export?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat user dengan hak yang tepat, menyiapkan DHCP server dan client, menyambungkan jaringan lokal ke internet dengan NAT, dan menulis filter rules yang memblokir tepat yang dimaksud.',
    alat: ['Router MikroTik dengan RouterOS', 'Winbox', 'Laptop yang tersambung ke ether2', 'Kabel dari ether1 ke sumber internet'],
    langkah: [
      { judul: 'Mulai dari konfigurasi kosong',
        isi: `Reset dengan opsi No Default Configuration dan Do Not Backup, atau lewat terminal: \`/system reset-configuration no-defaults=yes skip-backup=yes\`. Setelah itu router tidak punya alamat IP, DHCP, NAT, maupun firewall.` },
      { judul: 'Atur identity dan user',
        isi: `Beri nama router di System > Identity. Ganti kata sandi admin, lalu buat user dengan grup read dan write. Periksa hak tiap grup dengan \`/user group print\`.` },
      { judul: 'Sambungkan ether1 ke internet',
        isi: `Tambahkan DHCP client di ether1. Tunggu sampai statusnya bound: router sudah mendapat alamat, gateway, dan DNS dari jaringan di atasnya.` },
      { judul: 'Siapkan jaringan lokal di ether2',
        isi: `Beri ether2 alamat seperti \`192.168.10.1/24\`, lalu jalankan DHCP Setup pada ether2. Wizard itu membuat pool alamat, DHCP server, dan pengaturan jaringan untuk klien sekaligus.` },
      { judul: 'Tambahkan NAT masquerade',
        isi: `Buat aturan NAT dengan chain srcnat, out-interface ether1, dan action masquerade. Uji dengan ping ke 8.8.8.8 dari laptop.` },
      { judul: 'Tulis filter rules, lalu uji dari dua arah',
        isi: `Blokir HTTP di chain forward, ping ke router di chain input, dan Winbox dari ether2. Setelah itu uji juga dari arah internet dan dari router sendiri, bukan hanya dari laptop.` }
    ],
    cek: [
      'Kamu bisa menyebut hak apa saja yang dimiliki grup read, termasuk yang mengejutkan',
      'Laptop mendapat alamat dari pool, dan kamu bisa membaca daftar sewa di IP > DHCP Server > Leases',
      'Kamu bisa menjelaskan kenapa masquerade lebih cocok daripada src-nat untuk sambungan ISP berbasis DHCP',
      'Router tetap bisa melakukan ping ke internet setelah aturan pemblokir ping dipasang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa urutan dan arah menentukan segalanya',

  konsep: `Semua angka di topik ini berasal dari program di bawah. RouterOS tidak bisa dijalankan di sini, jadi mekanismenya dimodelkan dengan Python. Daftar hak grup user diambil dari dokumentasi resmi RouterOS.

**User dan grup: read ternyata boleh reboot**

Setiap user RouterOS masuk satu grup, dan setiap grup adalah daftar **policy** — hak satuan. Tiga grup bawaannya:

| Policy | read | write | full |
|---|---|---|---|
| read | ya | ya | ya |
| write | - | ya | ya |
| reboot | ya | ya | ya |
| sensitive | ya | ya | ya |
| policy | - | - | ya |
| ftp | - | - | ya |

- Beda **write** dari **read** cuma satu policy: \`write\`, hak mengubah konfigurasi.
- Beda **full** dari **write**: \`policy\` (mengelola user dan grup), \`ftp\`, dan \`rest-api\`.
- Yang mengejutkan: **read punya policy reboot.** User yang "cuma boleh melihat" tetap bisa me-restart router — dan memutus internet satu ruangan.

Kalau butuh user yang benar-benar hanya melihat, buat grup sendiri tanpa \`reboot\` dan pakai grup itu.

**DHCP: empat pesan dan satu tabel sewa**

Laptop yang baru tersambung belum punya alamat, jadi ia berteriak ke seluruh jaringan:

1. **DISCOVER** — dari 0.0.0.0 ke 255.255.255.255: "ada DHCP server?"
2. **OFFER** — server menawarkan alamat yang masih bebas di pool
3. **REQUEST** — laptop meminta alamat yang ditawarkan
4. **ACK** — server mengesahkan, beserta mask, gateway, DNS, dan **masa sewa**

Server mencatat setiap sewa: alamat MAC mana memakai alamat mana, sampai kapan. Dari simulasi dengan pool 5 alamat dan sewa 10 menit:

- Tujuh perangkat tersambung: lima dapat alamat, **dua tidak dapat** — pool habis. Di laptop, kegagalan ini muncul sebagai alamat 169.254.x.x dari topik subnetting.
- Laptop pertama mati lalu menyala di menit 4: ia mendapat **alamat yang sama**, karena sewanya masih berlaku.
- Perangkat yang pergi tanpa memperpanjang sewa: di menit 12 alamatnya kembali ke pool dan dipakai perangkat yang tadi gagal.

Karena itu masa sewa adalah pertukaran. Sewa panjang membuat alamat perangkat yang sudah pergi tertahan lama; sewa pendek membuat klien lebih sering memperpanjang. Klien biasanya mulai memperpanjang saat separuh masa sewa berlalu.

**NAT masquerade: satu alamat publik untuk seruangan**

Alamat 192.168.x.x tidak bisa dipakai di internet. NAT menulis ulang alamat sumber setiap koneksi keluar menjadi alamat publik router, dan mencatatnya di tabel supaya balasannya bisa dikembalikan:

| Dari jaringan lokal | Setelah NAT |
|---|---|
| 192.168.10.10:50000 | 203.0.113.7:50000 |
| 192.168.10.11:50000 | 203.0.113.7:50001 |

Dua laptop kebetulan memakai port sumber yang sama, jadi router mengganti port salah satunya. Balasan ke port 50001 dikembalikan ke laptop kedua. Program ini memilih port berikutnya yang bebas; router sungguhan punya caranya sendiri, tetapi prinsipnya sama.

Paket **baru** dari internet ke 203.0.113.7:8080 tidak punya catatan di tabel, sehingga router tidak tahu harus meneruskannya ke siapa. Itulah sebabnya jaringan di balik NAT aman dari koneksi masuk secara bawaan — dan itulah sebabnya server lokal butuh **dst-nat** (port forwarding).

**Masquerade atau src-nat**

Keduanya bekerja di chain srcnat. Bedanya dari mana alamat baru diambil:

- **masquerade** — membaca alamat antarmuka keluar **saat itu**
- **src-nat** — memakai alamat tetap di to-addresses

Saat ISP mengganti alamat WAN dari 203.0.113.7 menjadi 203.0.113.50:

| Aksi | Alamat sumber | Hasil |
|---|---|---|
| masquerade | 203.0.113.50 | balasan kembali |
| src-nat | 203.0.113.7 | balasan tidak kembali |

Untuk ether1 yang alamatnya dari DHCP client, masquerade adalah pilihan yang benar. src-nat cocok untuk alamat publik statis. Tiga aksi lain dari laporan praktikum: **dst-nat** mengubah alamat tujuan (port forwarding), **redirect** membelokkan ke router itu sendiri, dan **netmap** memetakan satu subnet ke subnet lain satu lawan satu.

**Firewall filter: dari atas, berhenti di yang pertama cocok**

Filter punya tiga chain menurut **arah** paket terhadap router:

- **input** — menuju router itu sendiri: ping ke router, login Winbox
- **forward** — melewati router: laptop membuka situs di internet
- **output** — keluar dari router: router melakukan ping ke 8.8.8.8

Aturan di satu chain dibaca dari atas. Aturan pertama yang cocok menentukan nasib paket; kalau tidak ada yang cocok, paket **lolos**. Tiga aturan praktikum, diuji dengan enam paket:

| Paket | Hasil |
|---|---|
| laptop membuka situs HTTP | drop, aturan 1 |
| laptop membuka situs HTTPS | lolos |
| laptop ping router | drop, aturan 2 |
| Winbox dari LAN | drop, aturan 3 |
| Winbox dari internet | **lolos** |
| balasan ping router ke 8.8.8.8 | **drop, aturan 2** |

Dua baris terakhir adalah kejutannya:

- Aturan Winbox memakai in-interface ether2, jadi yang diblokir hanya akses dari jaringan lokal. Akses dari internet lewat ether1 — arah yang justru paling berbahaya — tetap terbuka.
- Aturan ping memblokir **semua** ICMP yang masuk ke router, termasuk balasan untuk ping yang dikirim router sendiri. Setelah aturan itu dipasang, \`ping 8.8.8.8\` dari terminal router gagal, padahal internetnya baik-baik saja.

Perbaikannya adalah pola yang juga dipakai konfigurasi bawaan RouterOS: taruh aturan **accept untuk koneksi established dan related** di paling atas. Balasan untuk koneksi yang dimulai router langsung lolos di aturan pertama, sedangkan ping baru dari laptop tetap diblokir. Ditambah satu aturan untuk Winbox dari ether1, keenam paket berakhir sesuai maksudnya.

**drop dan log-prefix**

**drop** membuang paket diam-diam, sehingga pengirim menunggu sampai Request Timed Out. **reject** mengirim penolakan, sehingga pengirim langsung tahu. Untuk akses dari internet, drop lebih umum karena tidak memberi tahu apa pun kepada pemindai.

\`log-prefix\` memberi label pada catatan log setiap kali aturan itu cocok, misalnya BLOK_PING. Labelnya hanya dipakai kalau \`log=yes\` diaktifkan pada aturan itu. Tanpa label, log router hanya berisi deretan paket yang sulit dibedakan aturannya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# ether1 ke internet, ether2 ke jaringan lokal
/ip dhcp-client add interface=ether1 disabled=no
/ip address add address=192.168.10.1/24 interface=ether2
/ip pool add name=pool-lan ranges=192.168.10.10-192.168.10.254
/ip dhcp-server add name=dhcp-lan interface=ether2 address-pool=pool-lan disabled=no
/ip dhcp-server network add address=192.168.10.0/24 gateway=192.168.10.1 dns-server=8.8.8.8
/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade`,
      penjelasan: `Enam baris yang sama dengan hasil klik DHCP Client, IP Address, DHCP Setup, dan NAT di Winbox — dan kenapa urutannya seperti itu.

**Kenapa ether1 dulu.**

DHCP client di ether1 memberi router tiga hal dari jaringan di atasnya: alamat untuk ether1, **rute bawaan** ke gateway ISP, dan DNS. Tanpa rute bawaan, router tidak tahu ke mana harus mengirim paket yang tujuannya bukan jaringan lokal. Status bound berarti ketiganya sudah diterima.

**Alamat ether2 menentukan jaringan lokal.**

\`192.168.10.1/24\` memberi dua informasi sekaligus: alamat router di jaringan lokal (.1), dan besarnya jaringan (/24, 254 alamat pakai). Alamat ini nantinya menjadi gateway setiap laptop.

**Pool tidak harus seluruh subnet.**

Pool dimulai dari .10, bukan .2. Alamat .2 sampai .9 sengaja disisakan untuk perangkat yang butuh alamat tetap — printer, server, CCTV — supaya DHCP tidak pernah membagikannya ke laptop. Kalau alamat tetap berada di dalam pool, suatu saat DHCP memberikan alamat yang sama ke perangkat lain dan keduanya bertabrakan.

**Dua bagian DHCP server.**

\`dhcp-server\` menentukan di antarmuka mana server mendengarkan dan dari pool mana alamat diambil. \`dhcp-server network\` menentukan apa yang ikut dibagikan bersama alamat: gateway dan DNS. Gateway itulah yang memberi tahu laptop ke mana harus mengirim paket yang tujuannya di luar jaringan lokal. Kalau gateway yang dibagikan salah, laptop tersambung ke router tetapi tidak ke internet.

**Masquerade terakhir.**

Aturan NAT memakai out-interface ether1, jadi yang diterjemahkan hanya paket yang keluar ke internet. Lalu lintas antarlaptop di jaringan lokal tidak disentuh. Karena masquerade membaca alamat ether1 setiap kali ada koneksi baru, aturan ini tetap benar walaupun ISP mengganti alamat lewat DHCP.

Wizard DHCP Setup di Winbox mengerjakan baris ketiga sampai kelima sekaligus. Menuliskannya satu per satu berguna untuk memahami apa yang sebenarnya dibuat wizard itu.`
    },
    {
      bahasa: 'python',
      kode: String.raw`/ip firewall filter
# 1-2: balasan untuk koneksi yang sudah ada selalu lolos
add chain=input connection-state=established,related action=accept
add chain=forward connection-state=established,related action=accept
# 3-5: aturan praktikum
add chain=forward protocol=tcp dst-port=80 action=drop log=yes log-prefix=BLOK_HTTP
add chain=input protocol=icmp action=drop log=yes log-prefix=BLOK_PING
add chain=input protocol=tcp dst-port=8291 in-interface=ether2 action=drop log=yes log-prefix=BLOK_WINBOX
# 6: Winbox dari internet juga ditutup
add chain=input protocol=tcp dst-port=8291 in-interface=ether1 action=drop log=yes log-prefix=WINBOX_WAN`,
      penjelasan: `Aturan praktikum ditambah tiga aturan yang membuatnya bekerja sesuai maksud.

**Kenapa accept established harus paling atas.**

Router mengikuti setiap koneksi dengan **connection tracking**. Paket pertama sebuah koneksi berstatus new; balasan dan paket-paket berikutnya berstatus established. Saat router melakukan ping ke 8.8.8.8, permintaannya keluar lewat chain output, dan balasannya masuk lewat chain input dengan status established.

Tanpa aturan 1, balasan itu turun ke aturan ping dan dibuang. Dengan aturan 1 di atasnya, balasan sudah diterima sebelum sempat sampai ke aturan ping. Ping baru dari laptop tetap berstatus new, jadi tetap diblokir. Urutan inilah yang membuatnya berbeda: aturan yang sama di bawah aturan ping tidak akan pernah tercapai.

Aturan 2 berguna untuk chain forward: setelah koneksi disetujui sekali, paket-paket berikutnya lolos di aturan pertama tanpa diperiksa ulang oleh semua aturan di bawahnya.

**Kenapa in-interface menentukan arah.**

Aturan Winbox praktikum memakai \`in-interface=ether2\`: hanya paket yang datang dari jaringan lokal yang cocok. Paket yang datang lewat ether1 tidak cocok, turun ke bawah daftar, dan lolos karena tidak ada aturan lain yang menangkapnya. Aturan 6 menutup arah itu. Di jaringan sungguhan, yang lebih umum justru sebaliknya: izinkan Winbox dari jaringan pengelola, tutup dari mana pun selain itu.

**Kenapa HTTP diblokir di forward, bukan input.**

Laptop yang membuka situs di internet mengirim paket yang **melewati** router, bukan **menuju** router. Aturan di chain input tidak pernah melihat paket itu. Memilih chain yang salah adalah alasan paling umum aturan firewall "tidak berpengaruh".

**Batas blokir port 80.**

Aturan ini memblokir HTTP tanpa enkripsi. Situs HTTPS di port 443 tetap terbuka, dan hampir semua situs sekarang memakai HTTPS. Untuk memblokir situs tertentu, dibutuhkan cara lain seperti daftar alamat atau DNS — di luar cakupan praktikum ini.`
    }
  ],

  kode: { python: String.raw`# ============================================
# MikroTik: hak user, DHCP, NAT masquerade, dan firewall filter
# ============================================
# RouterOS tidak bisa dijalankan di sini, jadi mekanismenya
# dimodelkan dengan Python. Alamat 203.0.113.x dan 198.51.100.x
# adalah blok dokumentasi (RFC 5737), bukan alamat sungguhan.

# --------------------------------------------
# 1. Grup user bawaan RouterOS (dari dokumentasi resmi)
# --------------------------------------------
GRUP = {
    "read": "local,telnet,ssh,reboot,read,test,winbox,password,web,"
            "sniff,sensitive,api,romon,!ftp,!write,!policy",
    "write": "local,telnet,ssh,reboot,read,write,test,winbox,password,"
             "web,sniff,sensitive,api,romon,!ftp,!policy",
    "full": "local,telnet,ssh,ftp,reboot,read,write,policy,test,winbox,"
            "password,web,sniff,sensitive,api,romon,rest-api",
}
hak = {g: {p for p in s.split(",") if not p.startswith("!")}
       for g, s in GRUP.items()}

print("--- grup user bawaan ---")
print("  policy     read  write  full")
for p in ["read", "write", "reboot", "sensitive", "policy", "ftp"]:
    print("  " + format(p, "<10") + "".join(
        format("ya" if p in hak[g] else "-", ">6") for g in GRUP))
print("  write - read :", ", ".join(sorted(hak["write"] - hak["read"])))
print("  full - write :", ", ".join(sorted(hak["full"] - hak["write"])))

# --------------------------------------------
# 2. DHCP server: DORA, pool, dan masa sewa
# --------------------------------------------
POOL = ["192.168.10." + str(i) for i in range(10, 15)]      # 5 alamat
SEWA = 10                                                    # menit
sewa = {}                                                    # mac -> (ip, habis)

def dhcp(mac, t, cetak=False):
    """Satu putaran DORA. Kembalikan IP atau None."""
    if cetak:
        print("  DISCOVER  " + mac + "  0.0.0.0 -> 255.255.255.255")
    if mac in sewa and sewa[mac][1] > t:                     # sewa lama masih ada
        ip = sewa[mac][0]
    else:
        dipakai = {ip for ip, habis in sewa.values() if habis > t}
        bebas = [ip for ip in POOL if ip not in dipakai]
        if not bebas:
            return None
        ip = bebas[0]
    if cetak:
        print("  OFFER     " + ip)
        print("  REQUEST   " + mac + " minta " + ip)
        print("  ACK       " + ip + "/24, gateway 192.168.10.1, sewa "
              + str(SEWA) + " menit")
    sewa[mac] = (ip, t + SEWA)
    return ip

print("\n--- DHCP: laptop pertama tersambung (menit 0) ---")
dhcp("aa:00:00:00:00:01", 0, cetak=True)

print("\n--- tujuh perangkat, pool cuma 5 alamat ---")
for i in range(2, 8):
    mac = "aa:00:00:00:00:0" + str(i)
    ip = dhcp(mac, 1)
    print("  " + mac + "  " + (ip if ip else "tidak dapat IP (pool habis)"))

print("\n--- laptop pertama mati lalu menyala lagi (menit 4) ---")
print("  aa:00:00:00:00:01  " + dhcp("aa:00:00:00:00:01", 4)
      + "  (alamat yang sama)")

print("\n--- menit 12: perangkat 03 sudah pergi, sewanya habis ---")
for mac in ["aa:00:00:00:00:01", "aa:00:00:00:00:02", "aa:00:00:00:00:04",
            "aa:00:00:00:00:05"]:
    sewa[mac] = (sewa[mac][0], 12 + SEWA)                   # yang masih ada memperpanjang
print("  aa:00:00:00:00:06  " + str(dhcp("aa:00:00:00:00:06", 12)))

# --------------------------------------------
# 3. NAT masquerade
# --------------------------------------------
tabel = {}                                                   # (ip_luar, port_luar) -> (ip_lokal, port_lokal)

def keluar(ip_wan, sumber, tujuan):
    ip, port = sumber
    luar = port
    while (ip_wan, luar) in tabel:                           # port sudah dipakai: cari lain
        luar += 1
    tabel[(ip_wan, luar)] = sumber
    return ip_wan, luar

def masuk(tujuan):
    return tabel.get(tujuan)

WEB = "198.51.100.20"
print("\n--- NAT masquerade, IP WAN 203.0.113.7 ---")
for sumber in [("192.168.10.10", 50000), ("192.168.10.11", 50000)]:
    ip, port = keluar("203.0.113.7", sumber, (WEB, 443))
    print("  " + sumber[0] + ":" + str(sumber[1]) + " -> " + WEB
          + ":443  jadi  " + ip + ":" + str(port))
asal = masuk(("203.0.113.7", 50001))
print("  balasan ke 203.0.113.7:50001 diteruskan ke " + asal[0] + ":" + str(asal[1]))
print("  internet -> 203.0.113.7:8080 (koneksi baru): "
      + ("diteruskan" if masuk(("203.0.113.7", 8080)) else "tak ada catatan"))

def ip_sumber(aksi, ip_antarmuka):
    # masquerade membaca IP antarmuka keluar; src-nat memakai alamat tetap
    return ip_antarmuka if aksi == "masquerade" else "203.0.113.7"

print("\n--- ISP mengganti IP WAN menjadi 203.0.113.50 ---")
ip_wan = "203.0.113.50"
for aksi in ["masquerade", "src-nat"]:
    ip = ip_sumber(aksi, ip_wan)
    print("  " + format(aksi, "<12") + "sumber " + format(ip, "<14")
          + ("balasan kembali" if ip == ip_wan else "balasan tidak kembali"))

# --------------------------------------------
# 4. Firewall filter: aturan dibaca dari atas, yang cocok pertama menang
# --------------------------------------------
def cocok(aturan, pkt):
    return all(pkt.get(k) == v or (k == "state" and pkt.get(k) in v)
               for k, v in aturan.items() if k not in ("aksi", "log"))

def saring(daftar, pkt):
    for no, aturan in enumerate(daftar, 1):
        if cocok(aturan, pkt):
            return aturan["aksi"], no, aturan.get("log", "")
    return "accept", "-", ""                                 # tidak ada yang cocok: lolos

PRAKTIKUM = [
    {"chain": "forward", "proto": "tcp", "port": 80, "aksi": "drop", "log": "BLOK_HTTP"},
    {"chain": "input", "proto": "icmp", "aksi": "drop", "log": "BLOK_PING"},
    {"chain": "input", "proto": "tcp", "port": 8291, "masuk": "ether2",
     "aksi": "drop", "log": "BLOK_WINBOX"},
]
PAKET = [
    ("laptop buka situs HTTP", {"chain": "forward", "proto": "tcp", "port": 80,
                                "masuk": "ether2", "state": "new"}),
    ("laptop buka situs HTTPS", {"chain": "forward", "proto": "tcp", "port": 443,
                                 "masuk": "ether2", "state": "new"}),
    ("laptop ping router", {"chain": "input", "proto": "icmp", "masuk": "ether2",
                            "state": "new"}),
    ("Winbox dari LAN", {"chain": "input", "proto": "tcp", "port": 8291,
                         "masuk": "ether2", "state": "new"}),
    ("Winbox dari internet", {"chain": "input", "proto": "tcp", "port": 8291,
                              "masuk": "ether1", "state": "new"}),
    ("balasan ping router->8.8.8.8", {"chain": "input", "proto": "icmp",
                                      "masuk": "ether1", "state": "established"}),
]

def uji(judul, daftar):
    print("\n--- " + judul + " ---")
    for nama, pkt in PAKET:
        aksi, no, log = saring(daftar, pkt)
        print("  " + format(nama, "<30") + format(aksi, "<7") + "aturan " + str(no)
              + ("  log " + log if log else ""))

uji("aturan praktikum", PRAKTIKUM)

PERBAIKAN = [
    {"chain": "input", "state": ("established", "related"), "aksi": "accept"},
    {"chain": "forward", "state": ("established", "related"), "aksi": "accept"},
] + PRAKTIKUM + [
    {"chain": "input", "proto": "tcp", "port": 8291, "masuk": "ether1",
     "aksi": "drop", "log": "WINBOX_WAN"},
]
uji("ditambah accept established di atas, blok Winbox WAN", PERBAIKAN)` },
  output: `--- grup user bawaan ---
  policy     read  write  full
  read          ya    ya    ya
  write          -    ya    ya
  reboot        ya    ya    ya
  sensitive     ya    ya    ya
  policy         -     -    ya
  ftp            -     -    ya
  write - read : write
  full - write : ftp, policy, rest-api

--- DHCP: laptop pertama tersambung (menit 0) ---
  DISCOVER  aa:00:00:00:00:01  0.0.0.0 -> 255.255.255.255
  OFFER     192.168.10.10
  REQUEST   aa:00:00:00:00:01 minta 192.168.10.10
  ACK       192.168.10.10/24, gateway 192.168.10.1, sewa 10 menit

--- tujuh perangkat, pool cuma 5 alamat ---
  aa:00:00:00:00:02  192.168.10.11
  aa:00:00:00:00:03  192.168.10.12
  aa:00:00:00:00:04  192.168.10.13
  aa:00:00:00:00:05  192.168.10.14
  aa:00:00:00:00:06  tidak dapat IP (pool habis)
  aa:00:00:00:00:07  tidak dapat IP (pool habis)

--- laptop pertama mati lalu menyala lagi (menit 4) ---
  aa:00:00:00:00:01  192.168.10.10  (alamat yang sama)

--- menit 12: perangkat 03 sudah pergi, sewanya habis ---
  aa:00:00:00:00:06  192.168.10.12

--- NAT masquerade, IP WAN 203.0.113.7 ---
  192.168.10.10:50000 -> 198.51.100.20:443  jadi  203.0.113.7:50000
  192.168.10.11:50000 -> 198.51.100.20:443  jadi  203.0.113.7:50001
  balasan ke 203.0.113.7:50001 diteruskan ke 192.168.10.11:50000
  internet -> 203.0.113.7:8080 (koneksi baru): tak ada catatan

--- ISP mengganti IP WAN menjadi 203.0.113.50 ---
  masquerade  sumber 203.0.113.50  balasan kembali
  src-nat     sumber 203.0.113.7   balasan tidak kembali

--- aturan praktikum ---
  laptop buka situs HTTP        drop   aturan 1  log BLOK_HTTP
  laptop buka situs HTTPS       accept aturan -
  laptop ping router            drop   aturan 2  log BLOK_PING
  Winbox dari LAN               drop   aturan 3  log BLOK_WINBOX
  Winbox dari internet          accept aturan -
  balasan ping router->8.8.8.8  drop   aturan 2  log BLOK_PING

--- ditambah accept established di atas, blok Winbox WAN ---
  laptop buka situs HTTP        drop   aturan 3  log BLOK_HTTP
  laptop buka situs HTTPS       accept aturan -
  laptop ping router            drop   aturan 4  log BLOK_PING
  Winbox dari LAN               drop   aturan 5  log BLOK_WINBOX
  Winbox dari internet          drop   aturan 6  log WINBOX_WAN
  balasan ping router->8.8.8.8  accept aturan 1`,

  kompleksitas: {
    tabel: [
      { operasi: 'Mencari alamat bebas di pool', waktu: 'O(p) untuk p alamat pool', memori: 'O(k) sewa aktif' },
      { operasi: 'Menerjemahkan paket NAT', waktu: 'O(1) per paket dengan tabel hash', memori: 'O(c) koneksi aktif' },
      { operasi: 'Menyaring satu paket', waktu: 'O(r) untuk r aturan di satu chain', memori: 'O(r)' },
      { operasi: 'Paket established dengan aturan accept di atas', waktu: 'O(1): berhenti di aturan pertama', memori: 'O(c) connection tracking' }
    ],
    intuisi: `Router kecil menangani ribuan paket per detik, jadi yang penting adalah biaya **per paket**.

NAT dan connection tracking memakai tabel yang dicari dengan kunci koneksi, sehingga menerjemahkan satu paket tidak bergantung pada banyaknya koneksi lain. Tabelnya yang membesar: setiap koneksi aktif memakan satu entri, dan router dengan memori kecil bisa kehabisan entri saat terlalu banyak koneksi terbuka.

Filter rules dibaca berurutan, jadi biayanya sebanding dengan posisi aturan yang cocok. Karena sebagian besar paket adalah bagian dari koneksi yang sudah berjalan, aturan accept established di urutan pertama tidak hanya memperbaiki logika, tetapi juga membuat sebagian besar paket selesai diperiksa di aturan pertama.`
  },

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Konfigurasi kelompok kami di Pertemuan 5 dan 6, beserta catatan untuk dikembangkan:

- **User**: laporan menulis user read "tidak bisa melakukan perubahan apa pun". Daftar policy bawaan RouterOS menunjukkan grup read masih memegang policy **reboot**, jadi user read tetap bisa mematikan layanan sementara.
- **DHCP Server**: di screenshot form DHCP Server > New, Address Pool masih **static-only**, artinya server hanya melayani klien yang punya lease statis. Wizard DHCP Setup yang membuat pool otomatis dari subnet.
- **Firewall**: blokir HTTP memakai chain forward, sedangkan blokir ping dan Winbox ke router memakai chain input, dan pemilihannya sudah tepat. Winbox hanya diblokir dari port LAN. Padahal router di-reset dengan *No Default Configuration*, sehingga aturan bawaan yang menolak input dari ether1 ikut hilang, dan sisi internet justru terbuka. Pola yang lazim: terima input \`connection-state=established,related\`, terima dari LAN, lalu drop sisanya dari ether1.
- **Waktu dan backup**: router tidak punya jam baterai. Screenshot awal menunjukkan tanggal 1970-01-02, dan beberapa berkas backup kelompok lain di router yang sama bertanggal 1970. Log baru bisa dipercaya setelah jam tersinkron. Berkas \`.backup\` terenkripsi aes-sha256 berbentuk biner. \`/export\` menghasilkan skrip teks yang bisa dibaca dan dibandingkan antar-pertemuan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memberi grup read kepada orang yang tidak boleh mengganggu router, karena dianggap hanya bisa melihat.',
      kenapa: 'Grup read bawaan RouterOS punya policy reboot, sehingga user itu tetap bisa me-restart router.',
      benar: 'Buat grup sendiri dengan policy yang benar-benar dibutuhkan, tanpa reboot, lalu periksa dengan /user group print.'
    },
    {
      salah: 'Memblokir semua ICMP di chain input tanpa aturan accept established di atasnya.',
      kenapa: 'Balasan ping yang dikirim router sendiri juga masuk lewat chain input, sehingga ikut dibuang dan router tampak tidak tersambung ke internet.',
      benar: 'Taruh accept untuk connection-state established,related di paling atas chain input.'
    },
    {
      salah: 'Mengira aturan Winbox dengan in-interface jaringan lokal sudah mengamankan router.',
      kenapa: 'Aturan hanya cocok untuk paket dari antarmuka itu. Akses dari antarmuka internet tidak cocok dan lolos, padahal arah itulah yang paling berbahaya.',
      benar: 'Uji dari setiap antarmuka. Batasi akses pengelolaan ke jaringan tertentu, dan tutup dari antarmuka internet.'
    },
    {
      salah: 'Memakai src-nat dengan alamat tetap untuk sambungan ISP yang alamatnya dari DHCP.',
      kenapa: 'Saat ISP mengganti alamat, src-nat tetap memakai alamat lama, sehingga balasan dari internet tidak pernah kembali.',
      benar: 'Pakai masquerade untuk antarmuka beralamat dinamis. Simpan src-nat untuk alamat publik statis.'
    },
    {
      salah: 'Memasukkan alamat printer atau server bertetapan ke dalam rentang pool DHCP.',
      kenapa: 'DHCP tidak tahu alamat itu dipakai perangkat bertetapan, sehingga suatu saat membagikannya ke laptop dan terjadi tabrakan alamat.',
      benar: 'Sisakan sebagian alamat di luar pool untuk perangkat bertetapan, atau buat static lease di DHCP server.'
    },
    {
      salah: 'Menulis aturan blokir situs di chain input.',
      kenapa: 'Lalu lintas laptop ke internet melewati router lewat chain forward, jadi aturan di input tidak pernah melihatnya.',
      benar: 'Tentukan dulu arah paket terhadap router: menuju router berarti input, melewati router berarti forward, dari router berarti output.'
    }
  ],

  analogi: `Bayangkan router sebagai **pos satpam di gerbang kompleks perumahan**.

**User dan grup** adalah kartu akses petugas. Kartu "read" katanya hanya untuk melihat buku tamu — tetapi ternyata juga bisa mematikan palang gerbang. Membaca label kartu tidak cukup; yang menentukan adalah daftar hak yang tercetak di baliknya.

**DHCP** adalah bagian penerima tamu yang membagikan nomor parkir. Tamu datang tanpa nomor, berteriak minta tempat, lalu diberi satu nomor dengan batas waktu. Kalau semua nomor habis, tamu baru tidak dapat tempat. Tamu yang pulang tanpa bilang, nomornya baru bebas setelah waktunya habis.

**NAT** adalah alamat kompleks. Surat dari setiap rumah keluar dengan satu alamat yang sama — alamat kompleks — dan satpam mencatat rumah mana mengirim surat ke mana. Balasan yang datang dicocokkan dengan catatan itu. Surat dari orang asing yang bukan balasan tidak punya catatan, jadi tidak diantar ke rumah mana pun.

**Firewall** adalah daftar perintah satpam, dibaca dari atas: "tamu yang membawa balasan untuk warga, persilakan", "tolak pedagang keliling", "tolak orang yang mau masuk pos". Satpam berhenti di perintah pertama yang cocok. Kalau perintah "tolak semua yang mengetuk pos" ditulis di atas perintah "balasan untuk warga boleh masuk", kurir yang membawa balasan untuk satpam sendiri pun ikut ditolak.`,

  latihan: [
    'Jalankan /user group print di router lab, lalu tulis policy yang dimiliki grup read dan write.',
    'Buat grup sendiri yang hanya bisa membaca tanpa bisa reboot, lalu uji dengan user baru.',
    'Kecilkan pool DHCP menjadi 3 alamat, sambungkan 4 perangkat, lalu catat alamat yang didapat perangkat keempat.',
    'Buka daftar Leases di DHCP server, lalu jelaskan arti kolom alamat MAC, alamat IP, dan sisa masa sewa.',
    'Buat static lease untuk satu laptop, lalu buktikan laptop itu selalu mendapat alamat yang sama.',
    'Ubah program supaya dua koneksi dari laptop yang sama ke tujuan berbeda memakai port sumber yang sama, lalu lihat tabel NAT-nya.',
    'Buat aturan dst-nat yang meneruskan port 8080 di router ke port 80 sebuah server lokal, lalu jelaskan urutan terjemahannya.',
    'Pasang aturan pemblokir ping tanpa accept established, lalu buktikan ping dari terminal router ke 8.8.8.8 gagal.',
    'Ubah action pemblokir HTTP dari drop menjadi reject, lalu bandingkan yang terlihat di peramban laptop.',
    'Aktifkan log=yes dengan log-prefix pada satu aturan, picu aturan itu, lalu cari catatannya di menu Log.'
  ],
  kunci: [
    {
      petunjuk: 'Baca daftar policy di tiap baris. Tanda seru di depan berarti tidak dimiliki.',
      jawab: `Menurut dokumentasi RouterOS yang dipakai di halaman ini:

- **read**: local, telnet, ssh, reboot, read, test, winbox, password, web, sniff, sensitive, api, romon
- **write**: semua milik read, ditambah **write**

Yang tidak dimiliki keduanya: ftp dan policy. Jadi user write bisa mengubah konfigurasi, tetapi tidak bisa mengelola user.

Daftarnya bisa sedikit berbeda antarversi. Kalau hasil di routermu lain, yang benar adalah hasil di routermu.`
    },
    {
      petunjuk: 'Policy yang tidak disebut berarti tidak dimiliki. Cukup sebutkan yang perlu.',
      jawab: `Perintahnya, ditulis menurut dokumentasi dan belum kujalankan di router:

1. \`/user group add name=pemantau policy=read,winbox,test\`
2. \`/user add name=pantau group=pemantau password=...\`
3. Masuk lewat Winbox sebagai \`pantau\`.

**Yang harus terbukti**

- \`/ip address print\` berhasil
- mengubah identitas router ditolak
- \`/system reboot\` ditolak karena izinnya kurang

Uji penolakannya di router lab, bukan di router yang sedang dipakai orang. Kalau ternyata pengaturannya salah, routernya benar-benar menyala ulang.`
    },
    {
      petunjuk: 'Tanyakan: apa yang dilakukan laptop kalau tidak ada yang menjawab DISCOVER-nya?',
      jawab: `1. \`/ip pool set pool-lan ranges=192.168.10.10-192.168.10.12\`
2. Hapus sewa lama di menu Leases supaya hitungannya mulai dari nol.
3. Sambungkan empat perangkat satu per satu.

Tiga perangkat mendapat .10 sampai .12, dengan urutan yang bisa berbeda. Perangkat keempat **tidak mendapat alamat dari router**. Di Windows, \`ipconfig\` menampilkan **169.254.x.x**, dan perangkat itu tidak bisa ke internet.

Ia baru berhasil setelah salah satu sewa habis atau dihapus. Kembalikan pool-nya setelah selesai.`
    },
    {
      petunjuk: `Buka IP, DHCP Server, tab Leases. Cocokkan satu baris dengan \`ipconfig /all\` di laptop.`,
      jawab: `- **MAC address**: identitas kartu jaringan. Dengan inilah server mengenali perangkat yang sama saat ia kembali.
- **Address**: alamat IP yang sedang dipinjamkan ke perangkat itu.
- **Expires after**: sisa masa sewa. Kalau mencapai nol tanpa diperpanjang, alamatnya boleh diberikan ke perangkat lain.

Angkanya melompat naik lagi sekitar separuh masa sewa, karena klien memperpanjang. Status **bound** berarti sewanya berlaku. Huruf **D** di depan berarti dinamis.

Ponsel modern sering memakai MAC acak per jaringan, jadi MAC di daftar bisa berbeda dari yang tertulis di kotaknya.`
    },
    {
      petunjuk: 'Ubah sewa yang sudah ada menjadi statis, lalu minta laptopnya melepas dan meminta alamat lagi.',
      jawab: `**Membuat**: di tab Leases, klik kanan laptopnya lalu pilih *Make Static*. Setelah itu alamatnya bisa diubah, misalnya menjadi 192.168.10.5, yang berada di luar pool.

**Membuktikan** di laptop:

1. \`ipconfig /release\`
2. \`ipconfig /renew\`
3. \`ipconfig\`, catat alamatnya
4. Ulangi setelah laptop dinyalakan ulang, dan setelah perangkat lain tersambung duluan

Alamatnya harus selalu sama. Di tab Leases, huruf D-nya hilang.

Kalau laptopnya memakai Wi-Fi, matikan dulu fitur MAC acak untuk jaringan itu. Kalau tidak, router menganggapnya perangkat lain.`
    },
    {
      petunjuk: 'Apa yang membedakan dua koneksi ke tujuan berbeda? Masukkan itu ke kunci tabelnya.',
      bahasa: 'python',
      kode: `def buat_nat(pakai_tujuan):
    tabel = {}
    def keluar(sumber, tujuan):
        port = sumber[1]
        kunci = lambda p: (p, tujuan) if pakai_tujuan else p
        while kunci(port) in tabel:
            port += 1
        tabel[kunci(port)] = sumber
        return port
    return keluar, tabel

laptop = ("192.168.10.10", 50000)
for nama, mode in (("kunci: port saja", False), ("kunci: port dan tujuan", True)):
    keluar, tabel = buat_nat(mode)
    print(nama)
    for tujuan in (("198.51.100.20", 443), ("198.51.100.99", 443)):
        print(f"  {laptop[0]}:{laptop[1]} -> {tujuan[0]}  jadi 203.0.113.7:{keluar(laptop, tujuan)}")
    print("  tabel:", tabel)`,
      keluaran: `kunci: port saja
  192.168.10.10:50000 -> 198.51.100.20  jadi 203.0.113.7:50000
  192.168.10.10:50000 -> 198.51.100.99  jadi 203.0.113.7:50001
  tabel: {50000: ('192.168.10.10', 50000), 50001: ('192.168.10.10', 50000)}
kunci: port dan tujuan
  192.168.10.10:50000 -> 198.51.100.20  jadi 203.0.113.7:50000
  192.168.10.10:50000 -> 198.51.100.99  jadi 203.0.113.7:50000
  tabel: {(50000, ('198.51.100.20', 443)): ('192.168.10.10', 50000), (50000, ('198.51.100.99', 443)): ('192.168.10.10', 50000)}`,
      catatan: `Program aslinya hanya melihat port luar, jadi koneksi kedua dipaksa memakai 50001. Setelah tujuannya ikut menjadi kunci, keduanya boleh memakai 50000. Balasannya tetap bisa dibedakan, karena datang dari alamat yang berbeda.

Inilah sebabnya satu alamat publik bisa melayani jauh lebih dari 65 ribu koneksi. Batas port-nya berlaku per tujuan, bukan untuk semuanya.`
    },
    {
      petunjuk: 'Tujuan harus diganti sebelum router memutuskan ke mana paketnya dikirim.',
      jawab: `\`/ip firewall nat add chain=dstnat in-interface=ether1 protocol=tcp dst-port=8080 action=dst-nat to-addresses=192.168.10.5 to-ports=80\`

**Urutannya**

1. Paket masuk lewat ether1 dengan tujuan 203.0.113.7:8080.
2. **dstnat** menggantinya menjadi 192.168.10.5:80 dan mencatatnya.
3. Router baru sekarang memilih rute: ke ether2.
4. **Filter chain forward** memeriksa paket itu.
5. Balasan dari server diterjemahkan kembali secara otomatis, sehingga pengunjung melihatnya berasal dari 203.0.113.7:8080.

**Jebakan**: filter bekerja **setelah** terjemahan, jadi ia melihat port **80**, bukan 8080. Aturan praktikum yang memblokir port 80 di chain forward akan membuang paket ini juga. Tambahkan aturan accept untuk 192.168.10.5 di atasnya.

Uji dari luar, misalnya dari ponsel dengan data seluler. Dari dalam jaringan sendiri, alamat publiknya butuh aturan tambahan (*hairpin NAT*).`
    },
    {
      petunjuk: 'Balasan ping masuk ke router lewat chain yang mana?',
      jawab: `1. Pastikan aturan \`chain=input protocol=icmp action=drop\` aktif, dan aturan accept established dinonaktifkan.
2. Di terminal router: \`ping 8.8.8.8 count=4\`. Hasilnya **timeout** semua.
3. Dari laptop: \`ping 8.8.8.8\`. Hasilnya **berhasil**, karena paketnya lewat chain **forward**.
4. Lihat penghitung paket pada aturan drop. Angkanya bertambah setiap kali router melakukan ping.

Permintaan dari router keluar dengan selamat. Yang dibuang adalah **balasannya**, karena masuk lewat chain input.

Setelah aturan \`connection-state=established,related action=accept\` diaktifkan di atasnya, ping dari router kembali berhasil, sementara ping dari laptop **ke** router tetap ditolak. Langkah ini kutulis dari cara kerja firewall-nya, belum kujalankan di router.`
    },
    {
      petunjuk: 'Bandingkan berapa lama laptop menunggu sebelum menampilkan galat.',
      jawab: `\`/ip firewall filter set [find log-prefix=BLOK_HTTP] action=reject reject-with=tcp-reset\`

| Hal | drop | reject dengan tcp-reset |
|---|---|---|
| Yang dikirim ke laptop | tidak ada | paket RST |
| Di peramban | berputar lama, lalu waktu habis | langsung gagal |
| Pesannya kira-kira | connection timed out | connection refused atau reset |

Untuk jaringan dalam, reject lebih ramah: pengguna langsung tahu dan aplikasi tidak menggantung. Untuk arah dari internet, drop lebih umum.

Pakai alamat \`http://\`, bukan \`https://\`. Peramban modern sering mencoba HTTPS lebih dulu, jadi \`curl -v http://example.com\` memberi hasil yang lebih jelas.`
    },
    {
      petunjuk: 'Tiga langkah: nyalakan, picu, lalu cari labelnya.',
      jawab: `1. \`/ip firewall filter set [find log-prefix=BLOK_PING] log=yes\`
2. Dari laptop: \`ping 192.168.10.1\`
3. \`/log print where message~"BLOK_PING"\`, atau buka menu Log di Winbox

Catatannya memuat label, chain, antarmuka masuk, MAC asal, protokol, serta alamat asal dan tujuan. Dari situ kamu tahu **siapa** yang memicunya dan **aturan mana** yang bekerja.

Matikan log-nya setelah selesai, atau batasi jumlahnya. Aturan yang sering terpicu bisa membanjiri log dan menimbun catatan yang penting.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-routing',
  judul: 'Routing Statis & Dinamis: RIP, OSPF, BGP',
  kategori: 'jaringan-komputer',
  tag: [
    'routing',
    'tabel routing',
    'longest prefix match',
    'default route',
    'RIP',
    'OSPF',
    'BGP',
    'distance vector',
    'link state'
  ],
  ringkas: 'Bagaimana paket menemukan jalan melewati puluhan router yang masing-masing hanya tahu langkah berikutnya.',
  fungsi: `**Menjelaskan perjalanan paket dari laptopmu ke peladen di benua lain.**

Tidak ada satu pun router yang tahu seluruh jalan. Masing-masing hanya punya tabel berisi "untuk tujuan itu, lempar ke sana". Halaman ini membahas bagaimana tabel itu dibaca, dan bagaimana ia terisi.

Terpakai di:

- **Mengatur router** — kantor cabang, kampus, warnet
- **Mencari masalah** — \`traceroute\` menunjukkan di router mana paket berhenti
- **Awan** — jaringan virtual di AWS dan sejenisnya juga punya tabel routing
- **Internet** — satu salah umumkan rute BGP pernah membuat layanan besar hilang dari internet`,
  feynman: {
    inti: `Bayangkan bertanya arah di kota asing. Orang pertama bilang, "Alun-alun? Lurus sampai pom bensin, tanya lagi di sana." Kamu tidak pernah mendapat peta lengkap. Kamu hanya mendapat **langkah berikutnya**. Router bekerja persis begitu.

Dari mana orang-orang itu tahu arahnya?

- **Statis**: pak RT memasang papan petunjuk dengan tangan. Kalau jalannya ditutup, papannya tetap menunjuk ke sana.
- **RIP**: warga saling bertanya, "Dari rumahmu ke alun-alun berapa belokan?" lalu menambah satu.
- **OSPF**: setiap warga membagikan keadaan jalan di depan rumahnya. Semua orang menyusun **peta yang sama**, lalu menghitung sendiri jalan tercepat.`,
    istilah: [
      {
        awam: 'papan petunjuk di persimpangan',
        teknis: 'tabel routing'
      },
      {
        awam: '"tanya lagi di sana"',
        teknis: 'next hop'
      },
      {
        awam: '"kalau tidak tahu, ke arah sana saja"',
        teknis: 'default route'
      },
      {
        awam: 'alamat yang paling rinci yang dituruti',
        teknis: 'longest prefix match'
      },
      {
        awam: 'kabar dari tetangga',
        teknis: 'distance vector'
      },
      {
        awam: 'peta lengkap yang disusun bersama',
        teknis: 'link state'
      }
    ],
    uji: [
      'Kalau dua baris tabel sama-sama cocok, baris mana yang dipakai?',
      'Kenapa RIP bisa memilih jalan yang lebih lambat?',
      'Apa yang terjadi pada rute statis saat kabelnya putus?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membaca tabel routing dengan benar, dan menghitung jalur OSPF di kertas.',
    alat: [
      'Python 3',
      'Cisco Packet Tracer atau GNS3 kalau ingin mencoba router'
    ],
    langkah: [
      {
        judul: 'Lihat tabel di laptopmu',
        isi: 'Di Windows jalankan `route print`, di Linux `ip route`. Cari baris `0.0.0.0`. Itu jalan keluar ke internet.'
      },
      {
        judul: 'Lacak perjalanan paket',
        isi: 'Jalankan `tracert 8.8.8.8` di Windows atau `traceroute 8.8.8.8` di Linux. Setiap baris adalah satu router.'
      },
      {
        judul: 'Latih longest prefix match',
        isi: 'Buat tabel dengan 10.0.0.0/8, 10.1.0.0/16, dan 0.0.0.0/0. Tentukan jalur untuk 10.1.2.3, 10.9.9.9, dan 8.8.8.8.'
      },
      {
        judul: 'Gambar jaringan empat router',
        isi: 'Beri setiap kabel sebuah biaya. Kerjakan Dijkstra di kertas dari satu router.'
      },
      {
        judul: 'Bandingkan dengan jumlah lompatan',
        isi: 'Hitung juga jalur dengan lompatan tersedikit. Kalau berbeda, kamu sudah melihat bedanya RIP dan OSPF.'
      },
      {
        judul: 'Putuskan satu kabel',
        isi: 'Hitung ulang. Protokol dinamis melakukan ini sendiri dalam hitungan detik.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan kenapa 10.1.2.3 memilih /16, bukan /8',
      'Jalur OSPF hasil hitunganmu sama dengan keluaran kode',
      'Kamu bisa menyebut kapan rute statis justru pilihan yang tepat'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Membaca tabel routing**

Setiap baris berisi jaringan tujuan, *next hop* atau pintu keluar, dan biaya. Aturan memilihnya:

- **Awalan terpanjang menang.** /24 mengalahkan /16, dan /16 mengalahkan /0. Yang lebih rinci selalu didahulukan.
- Kalau awalannya sama dan sumbernya berbeda, dipilih sumber yang **lebih dipercaya** (*administrative distance*).
- Kalau sumbernya sama, dipilih **biaya** terkecil.
- Kalau tidak ada yang cocok dan tidak ada default route, paketnya dibuang.

**Statis dan dinamis**

| | Statis | Dinamis |
|---|---|---|
| Diisi oleh | manusia | protokol |
| Saat kabel putus | tetap menunjuk ke sana | mencari jalan lain |
| Beban router | tidak ada | ada |
| Cocok untuk | jaringan kecil, satu jalan keluar | jaringan bercabang |

**Tiga protokol yang wajib dikenal**

| | RIP | OSPF | BGP |
|---|---|---|---|
| Jenis | distance vector | link state | path vector |
| Ukuran | jumlah lompatan | biaya dari kecepatan | kebijakan |
| Batas | 15 lompatan | ribuan rute, dibagi area | seluruh internet |
| Dipakai | nyaris hanya di kelas | dalam satu organisasi | antarorganisasi |

**RIP** membagikan seluruh tabelnya ke tetangga setiap 30 detik. Kabar buruk menyebar lambat dan bisa berputar (*count to infinity*). Karena itu 16 dianggap tak terhingga.

**OSPF** hanya mengirim perubahan. Setiap router punya peta yang sama lalu menjalankan **Dijkstra**. Di perangkat Cisco, biayanya 100 Mbps dibagi kecepatan. Akibatnya 100 Mbps dan 1 Gbps sama-sama bernilai 1 kalau patokannya tidak dinaikkan.

**BGP** menghubungkan *autonomous system*, yaitu jaringan milik ISP dan perusahaan besar. Pilihannya lebih sering soal kesepakatan bisnis daripada kecepatan.

**TTL** mencegah paket berputar selamanya. Setiap router menguranginya satu. Kalau nol, paket dibuang dan pengirimnya diberi tahu. \`traceroute\` memanfaatkan ini dengan sengaja mengirim TTL 1, 2, 3, dan seterusnya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import ipaddress

tabel = [("0.0.0.0/0", "ISP"), ("10.0.0.0/8", "Router-B"), ("10.1.0.0/16", "Router-C")]

def cari(tujuan):
    ip = ipaddress.ip_address(tujuan)
    cocok = [(ipaddress.ip_network(j), lewat) for j, lewat in tabel
             if ip in ipaddress.ip_network(j)]
    return max(cocok, key=lambda b: b[0].prefixlen)

for t in ("10.1.2.3", "10.9.9.9", "8.8.8.8"):
    jaringan, lewat = cari(t)
    print(t, "->", lewat, "lewat baris", jaringan)`,
      penjelasan: `Alamat 10.1.2.3 cocok dengan **ketiga** baris. \`max(... prefixlen)\` memilih yang paling rinci.

\`0.0.0.0/0\` cocok dengan alamat apa pun karena tidak ada bit yang harus sama. Panjang awalannya nol, jadi ia selalu kalah dari baris lain. Itulah kenapa ia bisa menjadi "pilihan terakhir" tanpa aturan khusus.

Urutan baris di tabel **tidak** berpengaruh. Ini berbeda dengan firewall, yang membaca dari atas dan berhenti di aturan pertama yang cocok. Keduanya sering tertukar.`
    },
    {
      bahasa: 'python',
      kode: `rute = {"A": 0}
tetangga = {"B": {"A": 1, "D": 1}, "C": {"A": 1, "D": 2}}   # kabar dari B dan C

for siapa, kabar in tetangga.items():
    for tujuan, jarak in kabar.items():
        if jarak + 1 < rute.get(tujuan, 16):
            rute[tujuan] = jarak + 1
            print("ke", tujuan, "lewat", siapa, "jarak", jarak + 1)
print(rute)`,
      penjelasan: `Inilah seluruh isi RIP: "tetanggaku bilang jaraknya 1, berarti dariku 2".

Kelemahannya terlihat dari yang **tidak** ada di sana. Router ini tidak tahu lewat mana B menuju D. Ia hanya percaya. Kalau jalan B ke D ternyata melewati router ini sendiri, keduanya bisa saling melempar paket.

Nilai 16 di \`rute.get(tujuan, 16)\` adalah "tak terhingga" versi RIP.`
    }
  ],
  kode: {
    python: String.raw`import heapq
import ipaddress

# Biaya OSPF = 1000 Mbps / kecepatan kabel (patokan sudah dinaikkan)
kabel = [("A", "B", 10), ("B", "D", 10), ("A", "C", 1000), ("C", "E", 1000), ("E", "D", 1000)]

def bangun(kabel):
    g = {}
    for x, y, mbps in kabel:
        biaya = max(1, 1000 // mbps)
        g.setdefault(x, {})[y] = biaya
        g.setdefault(y, {})[x] = biaya
    return g

def jalur(g, asal, tujuan, pakai_biaya=True):
    """Dijkstra. pakai_biaya=False -> setiap kabel dihitung 1 lompatan (gaya RIP)."""
    antre, selesai = [(0, asal, [asal])], set()
    while antre:
        jarak, simpul, lewat = heapq.heappop(antre)
        if simpul == tujuan:
            return jarak, lewat
        if simpul in selesai:
            continue
        selesai.add(simpul)
        for t, b in g[simpul].items():
            if t not in selesai:
                heapq.heappush(antre, (jarak + (b if pakai_biaya else 1), t, lewat + [t]))
    return None, []

g = bangun(kabel)
print("== A ke D ==")
n, l = jalur(g, "A", "D", pakai_biaya=False)
print("RIP  (lompatan):", n, "lewat", " > ".join(l), "- padahal kabelnya 10 Mbps")
n, l = jalur(g, "A", "D")
print("OSPF (biaya)   :", n, "lewat", " > ".join(l), "- semuanya 1000 Mbps")

print("\n== Kabel C-E putus ==")
g2 = bangun([k for k in kabel if k[:2] != ("C", "E")])
n, l = jalur(g2, "A", "D")
print("OSPF hitung ulang:", n, "lewat", " > ".join(l))
print("Rute statis lewat C: tetap ke C, dan paketnya tidak sampai")

print("\n== Tabel routing A dari hasil OSPF ==")
milik = {"B": "192.168.2.0/24", "C": "192.168.3.0/24", "D": "192.168.4.0/24", "E": "192.168.5.0/24"}
tabel = [("0.0.0.0/0", "B")]
for r, jaringan in milik.items():
    n, l = jalur(g, "A", r)
    tabel.append((jaringan, l[1]))
    print(jaringan.ljust(16), "next hop", l[1], "biaya", n)

def lempar(ip):
    a = ipaddress.ip_address(ip)
    return max((b for b in tabel if a in ipaddress.ip_network(b[0])),
               key=lambda b: ipaddress.ip_network(b[0]).prefixlen)

print("\n== Paket datang ==")
for ip in ("192.168.4.20", "8.8.8.8"):
    print(ip.ljust(14), "cocok", lempar(ip)[0].ljust(16), "-> lempar ke", lempar(ip)[1])`
  },
  output: `== A ke D ==
RIP  (lompatan): 2 lewat A > B > D - padahal kabelnya 10 Mbps
OSPF (biaya)   : 3 lewat A > C > E > D - semuanya 1000 Mbps

== Kabel C-E putus ==
OSPF hitung ulang: 200 lewat A > B > D
Rute statis lewat C: tetap ke C, dan paketnya tidak sampai

== Tabel routing A dari hasil OSPF ==
192.168.2.0/24   next hop B biaya 100
192.168.3.0/24   next hop C biaya 1
192.168.4.0/24   next hop C biaya 3
192.168.5.0/24   next hop C biaya 2

== Paket datang ==
192.168.4.20   cocok 192.168.4.0/24   -> lempar ke C
8.8.8.8        cocok 0.0.0.0/0        -> lempar ke B`,
  proyek: [
    {
      nama: 'Tiga rute menjadi satu (Quiz Jaringan Komputer)',
      isi: `Di kuis, aku menulis bahwa penggabungan rute (*summarization*) mengecilkan tabel routing, menghemat memori, dan mempercepat pencarian. Aku juga menyebut VLSM butuh protokol *classless* seperti OSPF, EIGRP, BGP, dan RIPv2.

Halaman ini menjelaskan bagian yang waktu itu belum kutulis: **kenapa penggabungan itu aman**. Kalau satu bagian kecil dari blok tersebut pindah ke tempat lain, cukup umumkan rute yang lebih rinci untuknya. Longest prefix match otomatis memilih yang rinci, sementara sisanya tetap memakai rute gabungan.`
    },
    {
      nama: 'Default route di router praktikum (Praktikum Jarkom)',
      isi: 'Port ether1 di router kelompokku meminta alamat lewat DHCP dari jaringan lab. Bersama alamat itu datang juga **default route**. Karena itu setelah NAT dipasang, laptop kami bisa ke internet tanpa seorang pun mengetik rute. Seluruh jaringan kecil dengan satu jalan keluar cukup hidup dengan satu baris: "selain jaringanku sendiri, lempar ke atas".'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira baris paling atas di tabel routing yang dipakai.',
      kenapa: 'Kebiasaan itu terbawa dari firewall, yang memang membaca dari atas.',
      benar: 'Yang dipakai adalah awalan terpanjang yang cocok, di baris mana pun ia berada.'
    },
    {
      salah: 'Mengonfigurasi rute pergi tanpa rute pulang.',
      kenapa: 'Paket sampai ke tujuan, tetapi balasannya tidak tahu jalan kembali. Gejalanya sama dengan tidak terhubung sama sekali.',
      benar: 'Periksa tabel di kedua ujung. Ping butuh perjalanan dua arah.'
    },
    {
      salah: 'Menganggap lompatan tersedikit pasti tercepat.',
      kenapa: 'RIP tidak tahu beda kabel 10 Mbps dan 1 Gbps.',
      benar: 'Pakai protokol yang menghitung biaya dari kecepatan, misalnya OSPF.'
    },
    {
      salah: 'Membiarkan patokan biaya OSPF 100 Mbps di jaringan modern.',
      kenapa: 'Kabel 100 Mbps, 1 Gbps, dan 10 Gbps semuanya bernilai 1, sehingga OSPF tidak bisa membedakannya.',
      benar: 'Naikkan auto-cost reference-bandwidth, dan samakan di semua router.'
    }
  ],
  analogi: `Bayangkan sistem kurir paket.

Petugas di Jakarta tidak tahu nama jalan di Merauke. Dia hanya melihat "Papua" lalu memasukkannya ke pesawat arah timur. Petugas di Jayapura melihat lebih rinci. Kurir terakhir baru membaca nomor rumah. Setiap orang membaca **secukupnya**.

Longest prefix match adalah papan sortir: ada kotak "Papua" dan ada kotak khusus "Papua, Merauke". Paket ke Merauke masuk ke kotak yang lebih khusus. Paket tanpa kotak masuk ke "Lain-lain", dan itulah default route.`,
  latihan: [
    'Tabel berisi 172.16.0.0/12, 172.16.5.0/24, dan 0.0.0.0/0. Tentukan baris yang dipakai untuk 172.16.5.9, 172.20.1.1, dan 172.40.1.1.',
    'Gambar lima router dengan biaya berbeda, lalu hitung jalur OSPF dari satu router ke semua yang lain.',
    'Jelaskan count to infinity dengan tiga router berjajar saat kabel paling ujung putus.',
    'Kantormu punya dua ISP. Bagaimana memakai rute statis supaya yang kedua hanya terpakai saat yang pertama mati?',
    'Kenapa traceroute kadang menampilkan tanda bintang, padahal situsnya bisa dibuka?'
  ],
  kunci: [
    {
      petunjuk: '/12 mencakup 16 nilai di oktet kedua: dari 16 sampai berapa?',
      jawab: `172.16.0.0/12 mencakup 172.16.0.0 sampai **172.31**.255.255.

- **172.16.5.9**: cocok dengan ketiganya. Yang terpanjang menang: **172.16.5.0/24**.
- **172.20.1.1**: cocok dengan /12 dan /0, jadi **172.16.0.0/12**.
- **172.40.1.1**: 40 berada di luar 16 sampai 31, jadi **0.0.0.0/0**.`
    },
    {
      petunjuk: 'Dijkstra: selalu selesaikan dulu router dengan jarak sementara terkecil.',
      jawab: 'Jaringannya boleh apa saja. Contohku punya enam kabel: A–B 4, A–C 1, C–B 2, B–D 5, C–D 8, dan D–E 3.',
      bahasa: 'python',
      kode: `import heapq

kabel = [("A","B",4), ("A","C",1), ("C","B",2), ("B","D",5), ("C","D",8), ("D","E",3)]
graf = {}
for a, b, w in kabel:
    graf.setdefault(a, []).append((b, w))
    graf.setdefault(b, []).append((a, w))

jarak, dari, antre, selesai = {"A": 0}, {}, [(0, "A")], []
while antre:
    d, x = heapq.heappop(antre)
    if x in selesai: continue
    selesai.append(x)
    for y, w in graf[x]:
        if d + w < jarak.get(y, 10**9):
            jarak[y], dari[y] = d + w, x
            heapq.heappush(antre, (d + w, y))

print("urutan selesai:", " ".join(selesai))
for r in sorted(jarak):
    jalur = [r]
    while jalur[-1] in dari: jalur.append(dari[jalur[-1]])
    jalur.reverse()
    print(f"{r}: biaya {jarak[r]:>2}, jalur {'-'.join(jalur)}", f", next hop {jalur[1]}" if r != "A" else "")`,
      keluaran: `urutan selesai: A C B D E
A: biaya  0, jalur A 
B: biaya  3, jalur A-C-B , next hop C
C: biaya  1, jalur A-C , next hop C
D: biaya  8, jalur A-C-B-D , next hop C
E: biaya 11, jalur A-C-B-D-E , next hop C`,
      catatan: `Perhatikan B. Kabel langsungnya berbiaya 4, tetapi lewat C hanya 3. OSPF memilih yang **lebih murah**, walaupun lompatannya lebih banyak. RIP akan memilih kabel langsung.

Yang masuk ke tabel routing A hanyalah next hop-nya. Di contoh ini semua tujuan keluar lewat C.`
    },
    {
      petunjuk: 'A – B – C, lalu kabel B–C putus. Apa yang dikatakan A kepada B tentang C?',
      bahasa: 'python',
      kode: `TAK_HINGGA = 16

def simulasi(split_horizon):
    a, b, putaran = 2, TAK_HINGGA, 0        # jarak ke C; B baru saja kehilangan kabelnya
    riwayat = [(a, b)]
    while (a, b) != (TAK_HINGGA, TAK_HINGGA):
        kabar_a = TAK_HINGGA if split_horizon else a    # A belajar rute ini dari B
        b = min(TAK_HINGGA, kabar_a + 1)
        a = min(TAK_HINGGA, b + 1)
        putaran += 1
        riwayat.append((a, b))
    return putaran, riwayat

for nama, mode in (("tanpa pencegahan", False), ("poison reverse", True)):
    n, r = simulasi(mode)
    print(f"{nama}: {n} putaran")
    print("  (A, B) =", " ".join(map(str, r)))`,
      keluaran: `tanpa pencegahan: 8 putaran
  (A, B) = (2, 16) (4, 3) (6, 5) (8, 7) (10, 9) (12, 11) (14, 13) (16, 15) (16, 16)
poison reverse: 1 putaran
  (A, B) = (2, 16) (16, 16)`,
      catatan: `Setelah kabelnya putus, A masih berkata "aku bisa ke C dengan jarak 2". A tidak menyebutkan bahwa jalannya lewat **B sendiri**. B percaya dan mencatat 3, lalu A mencatat 4, dan seterusnya sampai 16.

Dengan pembaruan RIP tiap 30 detik, itu bisa memakan beberapa menit. Selama itu, paket ke C berputar di antara A dan B.

**Pencegahannya**: *split horizon* (jangan mengabarkan rute ke tetangga yang mengajarkannya), *poison reverse* (kabarkan sebagai 16), dan pembaruan segera saat ada perubahan. Untuk lingkaran berisi tiga router atau lebih, dua yang pertama belum cukup, jadi batas 16 tetap diperlukan.`
    },
    {
      petunjuk: 'Dua default route, dengan tingkat kepercayaan yang berbeda.',
      jawab: `Ini disebut **floating static route**. Rute kedua diberi *distance* lebih besar supaya hanya dipakai kalau yang pertama hilang. Di MikroTik, belum kujalankan:

1. \`/ip route add dst-address=0.0.0.0/0 gateway=192.0.2.1 distance=1 check-gateway=ping\`
2. \`/ip route add dst-address=0.0.0.0/0 gateway=198.51.100.1 distance=2\`

\`check-gateway=ping\` penting. Tanpa itu, rute pertama hanya hilang kalau **kabelnya** mati. Kalau gangguannya ada di dalam jaringan ISP, router tetap mengirim ke sana.

Pemeriksaan itu pun hanya sampai gateway ISP. Untuk gangguan yang lebih jauh, periksa alamat di internet, misalnya lewat rute rekursif atau Netwatch.

Aturan NAT juga harus ada untuk **kedua** antarmuka. Sambungan yang sedang berjalan akan terputus saat berpindah, karena alamat publiknya berubah.`
    },
    {
      petunjuk: 'Tanda bintang berarti tidak ada jawaban. Apakah itu sama dengan paketnya tidak diteruskan?',
      jawab: `Tidak sama. Traceroute bergantung pada router yang mau **mengirim kabar** bahwa TTL-nya habis. Tanda bintang muncul kalau:

- router itu diatur untuk tidak mengirimnya, atau membatasi jumlahnya
- firewall membuang kabarnya di perjalanan pulang
- jawabannya datang terlalu lambat

Router itu tetap **meneruskan** paket biasa, jadi situsnya terbuka.

**Cara membacanya**: bintang di tengah yang disusul baris normal bukan masalah. Bintang dari satu titik **sampai akhir** baru perlu dicurigai, dan itu pun bisa saja karena server tujuannya tidak menjawab jenis paket traceroute. Uji dengan \`Test-NetConnection\` ke port 443.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-vlan-ipv6-wifi',
  judul: 'VLAN, IPv6 & Wi-Fi',
  kategori: 'jaringan-komputer',
  tag: [
    'VLAN',
    'trunk',
    '802.1Q',
    'IPv6',
    'SLAAC',
    'Wi-Fi',
    '802.11',
    'WPA3',
    'kanal',
    'CSMA/CA'
  ],
  ringkas: 'Memecah satu switch menjadi beberapa jaringan, alamat yang tidak akan habis, dan jaringan tanpa kabel.',
  fungsi: `**Tiga hal yang ada di hampir setiap jaringan modern, tetapi sering tidak dijelaskan bersama.**

- **VLAN** memisahkan tamu dari komputer keuangan tanpa membeli switch baru.
- **IPv6** mengganti alamat IPv4 yang jumlahnya sudah tidak cukup.
- **Wi-Fi** membawa jaringan lewat udara, dengan masalah yang tidak pernah dialami kabel.

Terpakai di:

- **Kantor dan kampus** — jaringan dosen, mahasiswa, tamu, dan kamera dipisah dengan VLAN
- **Jaringan seluler** — banyak operator memakai IPv6
- **Rumah** — memilih kanal dan pita Wi-Fi supaya tidak bertabrakan dengan tetangga
- **Peladen** — aplikasi yang hanya mendengarkan IPv4 bisa tidak terjangkau dari sebagian pengguna`,
  feynman: {
    inti: `**VLAN**: satu gedung, tetapi lift-nya memakai kartu berwarna. Kartu merah hanya bisa berhenti di lantai merah. Gedungnya satu, penghuninya merasa tinggal di gedung berbeda.

**IPv6**: nomor telepon yang terlalu pendek sudah habis dipakai. Solusinya nomor yang jauh lebih panjang, begitu panjang sampai setiap butir pasir pun bisa punya nomor sendiri.

**Wi-Fi**: satu ruang rapat, dan hanya **satu orang yang boleh bicara** pada satu waktu. Kalau dua orang bicara bersamaan, tidak ada yang terdengar. Makin ramai ruangannya, makin lama menunggu giliran.`,
    istilah: [
      {
        awam: 'kartu lift berwarna',
        teknis: 'VLAN ID'
      },
      {
        awam: 'lift barang yang mengangkut semua warna',
        teknis: 'port trunk'
      },
      {
        awam: 'stempel warna di tiap paket',
        teknis: 'tag 802.1Q'
      },
      {
        awam: 'nomor telepon super panjang',
        teknis: 'alamat IPv6'
      },
      {
        awam: 'menunggu ruangan sepi sebelum bicara',
        teknis: 'CSMA/CA'
      },
      {
        awam: 'ruang rapat yang berbeda',
        teknis: 'kanal'
      }
    ],
    uji: [
      'Kenapa dua VLAN di switch yang sama tidak bisa saling ping?',
      'Kenapa IPv6 tidak membutuhkan NAT?',
      'Kenapa hanya kanal 1, 6, dan 11 yang disarankan di 2,4 GHz?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa merancang pembagian VLAN, menyingkat alamat IPv6 dengan benar, dan memilih kanal Wi-Fi berdasarkan alasan.',
    alat: [
      'Python 3',
      'Cisco Packet Tracer untuk VLAN',
      'Aplikasi pemindai Wi-Fi di ponsel'
    ],
    langkah: [
      {
        judul: 'Rancang VLAN di kertas',
        isi: 'Tulis tiga kelompok pengguna. Beri setiap kelompok nomor VLAN dan satu subnet. Aturan praktisnya: **satu VLAN, satu subnet**.'
      },
      {
        judul: 'Tandai setiap port',
        isi: 'Port ke komputer adalah *access* dan milik satu VLAN. Port ke switch lain atau router adalah *trunk* dan membawa banyak VLAN.'
      },
      {
        judul: 'Tentukan siapa yang boleh menyeberang',
        isi: 'Antar-VLAN harus melewati router atau switch layer 3. Di situlah aturan firewall dipasang.'
      },
      {
        judul: 'Singkat alamat IPv6',
        isi: 'Ambil `2001:0db8:0000:0000:0000:ff00:0042:8329`. Buang nol di depan tiap kelompok, lalu ganti **satu** deretan nol dengan `::`.'
      },
      {
        judul: 'Lihat IPv6 milikmu',
        isi: 'Jalankan `ipconfig` atau `ip -6 addr`. Alamat yang diawali `fe80` selalu ada, bahkan tanpa internet.'
      },
      {
        judul: 'Pindai Wi-Fi sekitarmu',
        isi: 'Catat kanal yang dipakai tetangga. Hitung berapa yang bertumpuk dengan milikmu.'
      }
    ],
    cek: [
      'Setiap VLAN di rancanganmu punya subnet dan gateway sendiri',
      'Singkatan IPv6-mu cocok dengan keluaran Python',
      'Kamu bisa menjelaskan kenapa Wi-Fi kencang di brosur tetapi pelan di kelas penuh'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**VLAN**

Tanpa VLAN, siaran (*broadcast*) dari satu komputer didengar semua komputer di switch. VLAN memecah satu switch menjadi beberapa wilayah siaran.

| Port | Membawa | Dipasang ke |
|---|---|---|
| Access | satu VLAN, tanpa tag | komputer, printer |
| Trunk | banyak VLAN, dengan tag | switch lain, router, access point |

Tag **802.1Q** berukuran 4 bita dan disisipkan ke frame. Nomornya 12 bit, jadi yang bisa dipakai 1 sampai 4094.

Supaya dua VLAN bisa berbicara dibutuhkan router. Cara murahnya *router on a stick*: satu kabel trunk ke router dengan satu antarmuka virtual per VLAN.

**IPv6**

Panjangnya 128 bit, ditulis dalam delapan kelompok heksadesimal.

Aturan menyingkat:

- Nol di depan setiap kelompok dibuang.
- **Satu** deretan kelompok nol diganti \`::\`. Hanya satu, supaya panjang aslinya masih bisa dihitung.

| Awalan | Arti |
|---|---|
| \`fe80::/10\` | link-local, hanya di satu jaringan |
| \`2000::/3\` | alamat global di internet |
| \`fc00::/7\` | jaringan pribadi |
| \`ff00::/8\` | multicast |
| \`::1\` | diri sendiri, seperti 127.0.0.1 |

Yang berubah dari IPv4:

- **Tidak ada broadcast**, diganti multicast.
- **ARP diganti Neighbor Discovery** lewat ICMPv6. Karena itu memblokir seluruh ICMPv6 akan merusak jaringan.
- **SLAAC**: perangkat bisa membuat alamatnya sendiri dari awalan yang diumumkan router.
- NAT tidak lagi dibutuhkan untuk menghemat alamat. Perlindungannya harus datang dari **firewall**, bukan dari NAT.

**Wi-Fi**

| Generasi | Standar | Pita |
|---|---|---|
| Wi-Fi 4 | 802.11n | 2,4 dan 5 GHz |
| Wi-Fi 5 | 802.11ac | 5 GHz |
| Wi-Fi 6 dan 6E | 802.11ax | 2,4, 5, dan 6 GHz (6E) |
| Wi-Fi 7 | 802.11be | 2,4, 5, dan 6 GHz |

- **2,4 GHz** lebih jauh dan lebih tembus dinding, tetapi sempit dan ramai. Hanya tiga kanal yang tidak bertumpuk: 1, 6, dan 11.
- **5 GHz** lebih cepat dan lebih lega, tetapi lebih pendek jangkauannya.

Wi-Fi bersifat **setengah dupleks**: satu waktu satu pembicara. Perangkat tidak bisa mendengar tabrakan saat sedang mengirim, jadi ia **menghindari** tabrakan dengan menunggu acak lalu meminta konfirmasi. Itulah CSMA/**CA**. Ethernet lama memakai CSMA/**CD**, yaitu mendeteksi tabrakan.

**Keamanan**: WEP dan WPA sudah rusak. Pakai **WPA2-AES** minimal, dan **WPA3** kalau semua perangkat mendukung.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import ipaddress

panjang = "2001:0db8:0000:0000:0000:ff00:0042:8329"
a = ipaddress.ip_address(panjang)
print(a.compressed)
print(ipaddress.ip_address("::1").exploded)
print(ipaddress.ip_address("fe80::1").is_link_local)`,
      penjelasan: `\`::\` hanya boleh muncul sekali. Bayangkan \`2001::5::1\`. Ada enam kelompok nol yang harus dibagi ke dua tempat, dan tidak ada yang tahu pembagiannya.

Kalau ada dua deretan nol, yang disingkat adalah yang terpanjang. Python mengikuti aturan baku ini, jadi hasilnya bisa dipakai untuk memeriksa pekerjaanmu.

Di browser, alamat IPv6 harus ditulis dalam kurung siku, misalnya \`http://[2001:db8::1]:8080/\`, supaya titik duanya tidak tertukar dengan nomor port.`
    },
    {
      bahasa: 'python',
      kode: `def tumpang_tindih(a, b, lebar=22):
    """Kanal 2,4 GHz berjarak 5 MHz, sedangkan lebarnya sekitar 22 MHz."""
    return abs(a - b) * 5 < lebar

for a, b in ((1, 2), (1, 5), (1, 6), (6, 11)):
    print("kanal", a, "dan", b, "bertumpuk" if tumpang_tindih(a, b) else "bersih")`,
      penjelasan: `Jarak antarkanal hanya 5 MHz, tetapi satu sinyal selebar kira-kira 22 MHz. Jadi kanal 1 menutupi wilayah kanal 2, 3, 4, dan 5.

Yang mengejutkan: berbagi kanal yang **sama persis** dengan tetangga sering lebih baik daripada memilih kanal di sebelahnya. Di kanal yang sama, kedua jaringan bisa saling mendengar dan bergiliran. Di kanal yang bertumpuk sebagian, sinyal tetangga hanya menjadi **derau**.`
    }
  ],
  kode: {
    python: String.raw`import ipaddress

# ---------- 1. Switch dengan VLAN ----------
port = {1: ("PC-Dosen", 10), 2: ("Laptop-Mhs", 20), 3: ("PC-Dosen2", 10),
        4: ("HP-Tamu", 30), 5: ("Laptop-Mhs2", 20)}

def siaran(asal):
    vlan = port[asal][1]
    return [nama for p, (nama, v) in port.items() if v == vlan and p != asal]

print("== Siapa yang mendengar siaran? ==")
for p in (1, 2, 4):
    print("dari", port[p][0].ljust(10), "VLAN", port[p][1], "->", siaran(p) or "tidak ada")
print("tanpa VLAN, setiap siaran didengar", len(port) - 1, "perangkat")

# ---------- 2. Tag 802.1Q: nomor VLAN di dalam 16 bit ----------
print("\n== Isi tag 802.1Q ==")
prioritas, vlan = 5, 20
tci = (prioritas << 13) | vlan
print("prioritas", prioritas, "VLAN", vlan, "->", format(tci, "016b"), "=", hex(tci))
print("dibaca lagi: VLAN", tci & 0x0FFF, "prioritas", tci >> 13)
print("nomor VLAN terbesar yang muat:", 2 ** 12 - 1, "(4095 dicadangkan)")

# ---------- 3. IPv6 ----------
print("\n== IPv6 ==")
def eui64(awalan, mac):
    """SLAAC cara lama: alamat dibentuk dari MAC."""
    b = [int(x, 16) for x in mac.split(":")]
    b[0] ^= 0x02                           # balik bit ketujuh
    b[3:3] = [0xFF, 0xFE]                  # sisipkan di tengah
    akhir = int("".join(format(x, "02x") for x in b), 16)
    return ipaddress.ip_network(awalan)[akhir]

print("SLAAC dari MAC:", eui64("2001:db8:1:20::/64", "00:1a:2b:3c:4d:5e"))
jaringan = ipaddress.ip_network("2001:db8:1::/48")
print("satu /48 berisi", len(list(jaringan.subnets(new_prefix=64))), "jaringan /64")
print("satu /64 berisi", format(ipaddress.ip_network("2001:db8::/64").num_addresses, ","), "alamat")
print("seluruh IPv4  :", format(2 ** 32, ","), "alamat")

# ---------- 4. Wi-Fi: udara dipakai bergantian ----------
print("\n== Kecepatan per orang (hitungan kasar) ==")
nyata = 600 * 0.5                          # sekitar separuh habis untuk antre dan konfirmasi
for orang in (1, 10, 40):
    print(str(orang).rjust(3), "perangkat aktif:", round(nyata / orang, 1), "Mbps per perangkat")`
  },
  output: `== Siapa yang mendengar siaran? ==
dari PC-Dosen   VLAN 10 -> ['PC-Dosen2']
dari Laptop-Mhs VLAN 20 -> ['Laptop-Mhs2']
dari HP-Tamu    VLAN 30 -> tidak ada
tanpa VLAN, setiap siaran didengar 4 perangkat

== Isi tag 802.1Q ==
prioritas 5 VLAN 20 -> 1010000000010100 = 0xa014
dibaca lagi: VLAN 20 prioritas 5
nomor VLAN terbesar yang muat: 4095 (4095 dicadangkan)

== IPv6 ==
SLAAC dari MAC: 2001:db8:1:20:21a:2bff:fe3c:4d5e
satu /48 berisi 65536 jaringan /64
satu /64 berisi 18,446,744,073,709,551,616 alamat
seluruh IPv4  : 4,294,967,296 alamat

== Kecepatan per orang (hitungan kasar) ==
  1 perangkat aktif: 300.0 Mbps per perangkat
 10 perangkat aktif: 30.0 Mbps per perangkat
 40 perangkat aktif: 7.5 Mbps per perangkat`,
  proyek: [
    {
      nama: 'Satu router, satu wilayah (Praktikum Jarkom, pertemuan 5 dan 6)',
      isi: `Di praktikum, LAN kelompokku ada di port ether3 dengan alamat 192.168.30.0/24. Setiap kelompok mendapat router sendiri, jadi pemisahannya **fisik**.

Kalau semua kelompok harus berbagi satu switch, rancangannya menjadi VLAN: satu nomor per kelompok, subnet yang sama seperti sekarang, dan satu trunk ke router. Alamat dan aturan NAT-nya tidak berubah sama sekali. Yang hilang hanya tumpukan perangkatnya.`
    },
    {
      nama: 'Frame yang bisa membawa IPv6 (tugas Wireshark)',
      isi: 'Di tugas Wireshark aku menulis bahwa kalau kode jenis di frame Ethernet berbeda, misalnya ARP atau IPv6, cara memprosesnya juga berbeda. Kode itu bernama **EtherType**: `0x0800` untuk IPv4, `0x0806` untuk ARP, `0x86DD` untuk IPv6, dan **`0x8100`** untuk frame yang membawa tag VLAN. Jadi keempat hal itu dibedakan oleh dua bita yang sama yang sudah kubedah waktu itu.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menaruh dua VLAN di subnet yang sama.',
      kenapa: 'Komputer mengira lawannya satu jaringan lalu memanggil langsung lewat ARP. Siarannya tidak pernah menyeberang VLAN, jadi tidak ada jawaban.',
      benar: 'Satu VLAN satu subnet, lalu hubungkan lewat router.'
    },
    {
      salah: 'Lupa memasukkan VLAN ke daftar yang diizinkan di trunk.',
      kenapa: 'Kedua ujungnya terlihat benar, tetapi frame dibuang di tengah jalan.',
      benar: 'Periksa daftar VLAN di kedua sisi trunk, termasuk native VLAN-nya.'
    },
    {
      salah: 'Memakai dua kali tanda :: dalam satu alamat.',
      kenapa: 'Panjang tiap deretan nol tidak bisa ditentukan lagi.',
      benar: 'Singkat deretan terpanjang saja, dan tulis yang lain sebagai 0.'
    },
    {
      salah: 'Memilih kanal 3 karena kelihatannya kosong.',
      kenapa: 'Kanal 3 bertumpuk dengan 1 dan 6 sekaligus, jadi menerima derau dari keduanya.',
      benar: 'Pilih 1, 6, atau 11 yang paling sepi, atau pindah ke 5 GHz.'
    }
  ],
  analogi: `Bayangkan sebuah kos tiga lantai.

**VLAN** adalah pintu tangga yang dikunci per lantai. Bangunannya satu, tetapi teriakan di lantai satu tidak terdengar di lantai tiga. Kalau ingin mengirim barang ke lantai lain, kamu harus lewat **penjaga** di lobi (router), dan penjaga berhak menolak.

**IPv6** adalah memberi nomor rumah permanen kepada setiap penghuni. Sekarang, dengan IPv4 dan NAT, seluruh kos berbagi satu alamat dan penjaga harus mengingat surat siapa yang mana.

**Wi-Fi** adalah dapur bersama. Kompornya cepat, tetapi hanya satu orang yang bisa memakainya pada satu waktu. Menambah penghuni tidak menambah kompor. Menambah **dapur di lantai lain** (access point di kanal berbeda) baru menolong.`,
  latihan: [
    'Rancang VLAN untuk sekolah dengan guru, siswa, tamu, dan kamera. Tulis nomor, subnet, dan siapa yang boleh mengakses siapa.',
    'Singkat fe80:0000:0000:0000:0202:b3ff:fe1e:8329 dan panjangkan 2001:db8::5.',
    'Jelaskan kenapa switch layer 2 tidak bisa menghubungkan dua VLAN.',
    'Kelas berisi 40 laptop memakai satu access point. Beri tiga perbaikan dan urutkan dari yang termurah.',
    'Kenapa mematikan seluruh ICMP demi keamanan justru merusak jaringan IPv6?'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari pertanyaan: kelompok mana yang paling berbahaya kalau bisa menjangkau kelompok lain?',
      jawab: `| VLAN | Untuk | Subnet | Boleh mengakses |
|---|---|---|---|
| 10 | Guru | 10.10.10.0/24 | internet, printer, server nilai |
| 20 | Siswa | 10.10.20.0/22 | internet yang disaring, server belajar |
| 30 | Tamu | 10.10.30.0/24 | internet saja |
| 40 | Kamera | 10.10.40.0/24 | perekam saja, **tanpa internet** |

**Aturannya**

- Bawaannya semua antar-VLAN **ditolak**, lalu izinkan satu per satu.
- Hanya petugas TI, dari VLAN pengelolaan tersendiri (99), yang boleh membuka halaman kamera dan switch.
- Tamu juga tidak boleh saling melihat sesama tamu (*client isolation*).

Kamera sering jarang diperbarui, jadi dipisahkan supaya tidak menjadi pintu masuk. Siswa mendapat /22 karena jumlahnya bisa melebihi 254. Blok itu memuat 10.10.20.0 sampai 10.10.23.255, dan tidak bertabrakan dengan yang lain.`
    },
    {
      petunjuk: `Buang nol di depan setiap kelompok, lalu ganti satu deretan nol dengan \`::\`.`,
      bahasa: 'python',
      kode: `import ipaddress

panjang = ipaddress.IPv6Address("fe80:0000:0000:0000:0202:b3ff:fe1e:8329")
pendek = ipaddress.IPv6Address("2001:db8::5")
print("singkat:", panjang.compressed)
print("panjang:", pendek.exploded)`,
      keluaran: `singkat: fe80::202:b3ff:fe1e:8329
panjang: 2001:0db8:0000:0000:0000:0000:0000:0005`,
      catatan: `Yang pertama: tiga kelompok nol menjadi \`::\`, dan \`0202\` menjadi \`202\`. Nol di **belakang** tidak boleh dibuang.

Yang kedua: tertulis tiga kelompok (2001, db8, dan 5), jadi \`::\` mewakili 8 − 3 = **5** kelompok nol.`
    },
    {
      petunjuk: 'Dengan apa switch layer 2 mengenali tujuan, dan sampai mana siaran ARP bisa menjangkau?',
      jawab: `Switch layer 2 hanya membaca **MAC** dan nomor VLAN. Frame dari VLAN 10 hanya boleh keluar di port VLAN 10. Itulah gunanya VLAN.

Dari sisi komputer, dua VLAN biasanya berarti dua subnet. Komputer melihat tujuannya di luar subnetnya, lalu mengirim ke **gateway**. Untuk berpindah subnet, seseorang harus membaca alamat IP dan membuat frame baru, dan itu pekerjaan lapisan 3.

Yang bisa melakukannya: router (*router on a stick*) atau **switch layer 3**.`
    },
    {
      petunjuk: 'Semua laptop bergantian memakai udara yang sama. Kurangi yang mengantre, atau perbanyak udaranya.',
      jawab: `1. **Gratis**: arahkan laptop ke **5 GHz**, pilih kanal yang sepi, dan matikan kecepatan lama yang lambat. Satu perangkat lambat memakan waktu udara milik semua orang.
2. **Murah**: pindahkan yang tidak bergerak, seperti komputer guru dan proyektor, ke **kabel**. Batasi juga kecepatan per pengguna.
3. **Mahal**: tambah **access point kedua** di kanal yang berbeda, atau ganti ke Wi-Fi 6 yang bisa melayani beberapa perangkat sekaligus.

Menaikkan daya pancar tidak menolong. Masalahnya antrean, bukan jarak. Dua access point di kanal yang **sama** juga tetap berbagi antrean yang sama.

Periksa dulu apakah penyebabnya memang Wi-Fi. Kalau internetnya hanya 20 Mbps untuk 40 orang, menambah access point tidak mengubah apa pun.`
    },
    {
      petunjuk: 'Di IPv6, tugas ARP dipindahkan ke protokol apa?',
      jawab: `ICMPv6 bukan hanya untuk ping. Ia menjalankan pekerjaan inti:

- **Neighbor Discovery**: mencari MAC dari sebuah alamat, pengganti ARP. Tanpa ini, komputer di satu jaringan pun tidak bisa saling mengirim.
- **Router Advertisement**: memberi tahu awalan alamat dan gateway. Tanpa ini, SLAAC tidak berjalan.
- **Packet Too Big**: router IPv6 tidak memecah paket. Tanpa kabar ini, sambungan terbuka tetapi berhenti saat mengirim data besar.
- **Duplicate Address Detection**: memastikan alamatnya belum dipakai.

Yang benar: izinkan jenis-jenis itu, batasi lajunya, dan tolak pesan Neighbor Discovery yang datang dari luar jaringan. RFC 4890 memuat daftarnya.

Di IPv4 pun, memblokir seluruh ICMP mengganggu, karena pencarian ukuran paket yang pas ikut gagal.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-qos',
  judul: 'QoS & Komunikasi Waktu Nyata',
  kategori: 'jaringan-komputer',
  tag: [
    'QoS',
    'latensi',
    'jitter',
    'packet loss',
    'token bucket',
    'penjadwalan paket',
    'DiffServ',
    'RTP',
    'VoIP',
    'bufferbloat'
  ],
  ringkas: 'Kenapa panggilan video putus-putus padahal internetnya cepat, dan cara mendahulukan paket yang tidak bisa menunggu.',
  fungsi: `**Unduhan tidak peduli paketnya terlambat setengah detik. Percakapan peduli.**

Internet memperlakukan semua paket sama. QoS (*Quality of Service*) adalah cara untuk membedakannya.

Terpakai di:

- **Rapat daring dan gim** — keduanya butuh tepat waktu, bukan kecepatan besar
- **Router rumahan** — pengaturan QoS atau SQM mencegah satu unduhan merusak panggilan semua orang
- **Kantor dengan telepon IP** — paket suara didahulukan di switch dan router
- **Merancang aplikasi video** — ukuran penyangga menentukan lancar atau tidaknya`,
  feynman: {
    inti: `Kamu mengirim surat ke teman. Surat datang besok atau lusa, tidak masalah.

Sekarang kamu **mengobrol**. Kalau setiap kalimat tiba setengah detik terlambat, kalian saling memotong. Kalau jedanya berubah-ubah, lebih parah lagi.

Ada tiga hal yang berbeda:

- **Latensi**: berapa lama sampai.
- **Jitter**: seberapa berubah-ubah lamanya.
- **Kehilangan**: berapa yang tidak sampai.

Untuk melawan jitter, penerima menahan suara sebentar lalu memutarnya dengan jarak yang rata. Seperti menimbun beberapa piring sebelum pesta dimulai, supaya pelayan yang terlambat tidak terasa.`,
    istilah: [
      {
        awam: 'berapa lama sampai',
        teknis: 'latensi'
      },
      {
        awam: 'seberapa berubah-ubah',
        teknis: 'jitter'
      },
      {
        awam: 'yang tidak sampai',
        teknis: 'packet loss'
      },
      {
        awam: 'menimbun sebelum memutar',
        teknis: 'jitter buffer (playout buffer)'
      },
      {
        awam: 'jalur khusus ambulans',
        teknis: 'priority queueing'
      },
      {
        awam: 'jatah karcis yang menumpuk',
        teknis: 'token bucket'
      },
      {
        awam: 'semua diperlakukan sama',
        teknis: 'best effort'
      }
    ],
    uji: [
      'Kenapa suara lebih baik memakai UDP daripada TCP?',
      'Kenapa menambah kapasitas penyangga router bisa membuat panggilan video lebih buruk?',
      'Apa bedanya token bucket dan leaky bucket?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengukur latensi dan jitter, menghitung aliran yang lolos token bucket, dan menjelaskan pengaruh ukuran jitter buffer.',
    alat: [
      'Python 3',
      '`ping`'
    ],
    langkah: [
      {
        judul: 'Ukur saat jaringan sepi',
        isi: 'Jalankan `ping -n 20 8.8.8.8` di Windows, atau `-c 20` di Linux. Catat rata-ratanya dan selisih terbesarnya.'
      },
      {
        judul: 'Ukur saat sibuk',
        isi: 'Ulangi sambil mengunduh berkas besar. Kalau latensinya melonjak, itulah *bufferbloat*.'
      },
      {
        judul: 'Simulasikan token bucket',
        isi: 'Jalankan contoh kodenya, lalu ubah kedalaman embernya.'
      },
      {
        judul: 'Ubah jitter buffer',
        isi: 'Dari 20 ms ke 100 ms. Perhatikan paket yang terlambat dan penundaan totalnya.'
      },
      {
        judul: 'Bandingkan antrean',
        isi: 'FIFO dan prioritas, dengan beban yang sama.'
      }
    ],
    cek: [
      'Kamu bisa menyebut target latensi untuk percakapan',
      'Kamu bisa menjelaskan pertukaran di jitter buffer',
      'Kamu bisa menjelaskan kenapa prioritas penuh bisa membuat antrean lain kelaparan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Kebutuhan tiap aplikasi**

| Aplikasi | Latensi | Jitter | Kehilangan | Kapasitas |
|---|---|---|---|---|
| Panggilan suara | sangat peka | sangat peka | tahan sedikit | kecil |
| Rapat video | sangat peka | sangat peka | tahan sedikit | sedang |
| Gim daring | sangat peka | peka | tahan sedikit | kecil |
| Menonton video | tidak peka | tidak peka, ada penyangga besar | diulang TCP | besar |
| Unduhan, surel | tidak peka | tidak peka | tidak boleh ada | bebas |

Rekomendasi ITU-T G.114 menyebut sampai **150 ms** satu arah nyaman untuk kebanyakan percakapan. Di atas 400 ms umumnya tidak bisa diterima.

**Empat alat QoS**

1. **Menandai**: memberi label di kepala paket, misalnya DSCP di IP.
2. **Mengatur laju**: token bucket atau leaky bucket.
3. **Menjadwalkan**: siapa keluar duluan.
4. **Mengatur antrean**: membuang paket lebih awal supaya antreannya pendek.

**Leaky bucket dan token bucket**

| Hal | Leaky bucket | Token bucket |
|---|---|---|
| Keluaran | selalu rata | boleh melonjak sesaat |
| Saat diam | tidak menabung | karcis menumpuk sampai penuh |
| Dua angkanya | laju, ukuran antrean | laju r, kedalaman b |

Dengan token bucket, jumlah data yang lolos dalam t detik paling banyak **b + r × t**.

**Penjadwalan antrean**

| Cara | Aturan | Risikonya |
|---|---|---|
| FIFO | yang datang dulu | paket suara tertahan di belakang unduhan |
| Prioritas penuh | kelas tinggi selalu dulu | kelas rendah bisa kelaparan |
| Weighted fair queueing | dibagi menurut bobot | lebih rumit |

**Dua rancangan besar**

- **IntServ**: setiap aliran memesan kapasitas dengan RSVP. Janjinya kuat, tetapi setiap router harus mengingat setiap aliran, jadi tidak sanggup sebesar internet.
- **DiffServ**: paket dibagi ke beberapa kelas. Router cukup melihat labelnya. Inilah yang dipakai di kantor dan jaringan penyedia.

Di internet umum, label itu biasanya **diabaikan** begitu keluar dari jaringanmu.

**Protokol waktu nyata**

| Protokol | Tugasnya |
|---|---|
| RTP | membawa suara dan video, dengan nomor urut dan penanda waktu, biasanya di atas UDP |
| RTCP | laporan mutu: hilang berapa, jitter berapa |
| SIP | memanggil, menerima, dan menutup panggilan |
| WebRTC | paket lengkap di browser, memakai RTP yang dienkripsi |

Kenapa bukan TCP? TCP mengirim ulang paket yang hilang dan **menahan** semua paket sesudahnya. Suara yang tiba terlambat sudah tidak berguna. Lebih baik satu suku kata hilang.

**Bufferbloat.** Router dengan penyangga sangat besar jarang membuang paket, jadi TCP terus mempercepat kirimannya, dan antreannya memanjang sampai ratusan milidetik. Obatnya pengelolaan antrean cerdas seperti FQ-CoDel, atau membatasi laju sedikit di bawah kecepatan jalur.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def jitter_rtp(berangkat, tiba):
    j = 0.0
    for i in range(1, len(tiba)):
        d = abs((tiba[i] - tiba[i-1]) - (berangkat[i] - berangkat[i-1]))
        j += (d - j) / 16
    return j

kirim = [i * 20 for i in range(200)]
stabil = [t + 80 for t in kirim]
goyang = [t + (80 if i % 2 else 50) for i, t in enumerate(kirim)]
print(f"selalu 80 ms          : jitter {jitter_rtp(kirim, stabil):.1f} ms")
print(f"bergantian 50 dan 80  : jitter {jitter_rtp(kirim, goyang):.1f} ms")`,
      penjelasan: `Rumus ini dari RFC 3550, standar RTP. Yang dibandingkan adalah **selisih jarak antarpaket**, jadi jam pengirim dan penerima tidak perlu sama.

Baris pertama latensinya 80 ms tetapi jitternya nol. Baris kedua rata-ratanya lebih cepat, 65 ms, tetapi jitternya mendekati 30 ms dan suaranya lebih buruk. Pembagi 16 menghaluskan angkanya, supaya satu paket yang aneh tidak langsung mengubah semuanya.`
    },
    {
      bahasa: 'python',
      kode: `import heapq

def layani(paket, prioritas):
    """paket: (tiba, kelas, lama). Kelas 0 = suara. Hasil: tunggu terlama per kelas."""
    paket, antre, t, i, tunggu = sorted(paket), [], 0, 0, {0: 0, 1: 0}
    while i < len(paket) or antre:
        if not antre: t = max(t, paket[i][0])
        while i < len(paket) and paket[i][0] <= t:
            tiba, kelas, lama = paket[i]
            heapq.heappush(antre, ((kelas if prioritas else 0), tiba, i, kelas, lama)); i += 1
        _, tiba, _, kelas, lama = heapq.heappop(antre)
        tunggu[kelas] = max(tunggu[kelas], t - tiba)
        t += lama
    return tunggu

suara = [(n * 20, 0, 1) for n in range(20)]
unduhan = [(100, 1, 12)] * 15                # 15 paket besar datang sekaligus
for nama, p in (("FIFO", False), ("prioritas", True)):
    w = layani(suara + unduhan, p)
    print(f"{nama:<10} suara menunggu paling lama {w[0]:>3} ms, unduhan {w[1]:>3} ms")`,
      penjelasan: `Beban dan jalurnya sama persis. Yang berubah hanya **urutan**.

Dengan prioritas pun suara masih menunggu. Paket besar yang sudah terlanjur dikirim tidak bisa dipotong di tengah. Itulah alasan ATM memakai sel kecil, dan alasan jalur lambat memecah paket besar.

Unduhannya hanya sedikit lebih lama. Suara memakai kapasitas sangat kecil, jadi mendahulukannya hampir tidak merugikan siapa pun.`
    }
  ],
  kode: {
    python: String.raw`import random

# 1. Token bucket: laju 100 paket/detik, kedalaman ember b
def token_bucket(datang, laju, b):
    karcis, lolos, terakhir = b, 0, 0.0
    for t in datang:
        karcis = min(b, karcis + (t - terakhir) * laju)
        terakhir = t
        if karcis > 0.999999:                    # toleransi pembulatan
            karcis -= 1; lolos += 1
    return lolos

lonjakan = [0.0] * 50 + [1.0] * 50                # 50 paket sekaligus, diam 1 detik, 50 lagi
rata = [i / 100 for i in range(100)]
print("Dari 100 paket, berapa yang lolos?  (laju 100 per detik)")
for b in (1, 20, 50):
    print(f"  ember {b:>2}: datang rata {token_bucket(rata, 100, b):>3}, melonjak {token_bucket(lonjakan, 100, b):>3}")

# 2. Jitter buffer: tiap 20 ms satu paket suara, penundaannya berubah-ubah
random.seed(8)
tunda = [40 + random.expovariate(1 / 15) for _ in range(5000)]
print("\nPenundaan jaringan: rata-rata", round(sum(tunda) / len(tunda)), "ms, paling lama", round(max(tunda)), "ms")
print("buffer   terlambat   penundaan yang didengar")
for buffer in (0, 20, 40, 60, 100):
    putar = 40 + buffer                             # dihitung dari penundaan terpendek
    telat = sum(d > putar for d in tunda) / len(tunda)
    print(f"{buffer:>4} ms {telat:>10.2%} {putar:>12} ms")

# 3. Bufferbloat: penyangga router penuh oleh unduhan
print("\nAntrean penuh di router dengan jalur unggah 10 Mbps")
for kb in (32, 256, 1024):
    print(f"  penyangga {kb:>4} KB: semua paket menunggu {kb * 1024 * 8 / 10e6 * 1000:>4.0f} ms")`
  },
  output: `Dari 100 paket, berapa yang lolos?  (laju 100 per detik)
  ember  1: datang rata 100, melonjak   2
  ember 20: datang rata 100, melonjak  40
  ember 50: datang rata 100, melonjak 100

Penundaan jaringan: rata-rata 55 ms, paling lama 146 ms
buffer   terlambat   penundaan yang didengar
   0 ms    100.00%           40 ms
  20 ms     25.54%           60 ms
  40 ms      7.00%           80 ms
  60 ms      1.96%          100 ms
 100 ms      0.08%          140 ms

Antrean penuh di router dengan jalur unggah 10 Mbps
  penyangga   32 KB: semua paket menunggu   26 ms
  penyangga  256 KB: semua paket menunggu  210 ms
  penyangga 1024 KB: semua paket menunggu  839 ms`,
  proyek: [
    {
      nama: 'Ping yang hanya dibaca "berhasil" (Praktikum Jarkom, pertemuan 2)',
      isi: `Di pertemuan 2, kelompokku menjalankan \`ping google.com\` dari terminal router untuk membuktikan bahwa sudah tersambung ke internet. Di laporannya tertulis bahwa ping juga menunjukkan seberapa cepat responsnya, tetapi angkanya tidak kami bahas.

Padahal keluaran itu sudah memuat bahan QoS: waktu tersingkat, rata-rata, terlama, dan persentase yang hilang. Selisih antara tersingkat dan terlama adalah petunjuk kasar jitter. Sambungan dengan rata-rata 40 ms yang stabil lebih enak untuk panggilan daripada rata-rata 30 ms yang sesekali melonjak ke 200 ms.`
    },
    {
      nama: 'Satu detik kurang (percobaan untuk catatan ini)',
      isi: `Aku menghitung penundaan di router yang penyangganya penuh. Dengan jalur unggah 10 Mbps, penyangga 1 MB menahan setiap paket **839 ms**. Penyangga 32 KB hanya **26 ms**.

Jadi panggilan video yang rusak saat ada yang mengunggah berkas besar tidak selalu butuh paket internet yang lebih mahal. Kadang yang diperlukan hanya antrean yang lebih pendek.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira internet cepat pasti bagus untuk panggilan video.',
      kenapa: 'Panggilan hanya butuh beberapa Mbps. Yang merusaknya latensi, jitter, dan kehilangan.',
      benar: 'Ukur ketiganya, terutama saat jaringannya sibuk.'
    },
    {
      salah: 'Memberi prioritas tertinggi ke semua aplikasi penting.',
      kenapa: 'Kalau semuanya didahulukan, tidak ada yang didahulukan.',
      benar: 'Batasi kelas tertinggi untuk yang benar-benar peka waktu, dan beri batas lajunya.'
    },
    {
      salah: 'Memperbesar jitter buffer sampai tidak ada paket yang terlambat.',
      kenapa: 'Penundaannya bertambah untuk semua kalimat, dan percakapan menjadi saling memotong.',
      benar: 'Terima sedikit kehilangan, sekitar satu persen, dan sembunyikan dengan pengisi suara.'
    },
    {
      salah: 'Mengira QoS menambah kapasitas.',
      kenapa: 'QoS hanya mengatur urutan dan jatah. Kalau jalurnya kurang besar untuk semua, tetap ada yang dikorbankan.',
      benar: 'Pakai QoS untuk melindungi yang peka, dan tambah kapasitas kalau jalurnya selalu penuh.'
    }
  ],
  analogi: `Rumah sakit.

**Best effort**: semua orang mengantre di satu loket. Orang serangan jantung berdiri di belakang orang yang minta surat keterangan.
**Prioritas**: ada UGD. Yang gawat masuk duluan.
**Token bucket**: tiap perusahaan mendapat jatah 10 pasien per hari dan boleh menabung sampai 30. Rombongan sesekali masih dilayani, tetapi tidak setiap hari.
**Jitter buffer**: dokter baru mulai setelah tiga pasien duduk di ruang tunggu, supaya ia tidak menganggur saat ada yang terlambat.`,
  latihan: [
    'Token bucket punya laju 2 MB per detik dan kedalaman 5 MB. Jalurnya 10 MB per detik. Berapa lama lonjakan kecepatan penuh bisa berlangsung kalau embernya penuh?',
    'Suara 64 kbps dikirim setiap 20 ms lewat RTP, UDP, dan IP, dengan kepala total 40 byte. Hitung ukuran isi, ukuran paket, dan laju sebenarnya.',
    'Penundaan lima paket: 50, 52, 49, 90, 51 ms. Paket mana yang terlambat kalau suara diputar 60 ms setelah dikirim? Berapa penyangga yang diperlukan supaya semuanya tepat waktu, dan apa ruginya?',
    'Kenapa menonton video di YouTube nyaman memakai TCP, tetapi rapat daring sebaiknya tidak?',
    'Di rumahmu, setiap ada yang mengunggah video, panggilan orang lain putus-putus. Tulis cara membuktikan penyebabnya dan dua perbaikannya.'
  ],
  kunci: [
    {
      petunjuk: 'Selama lonjakan, ember terkuras 10 dan terisi 2 pada saat yang sama.',
      jawab: `Ember berkurang 10 − 2 = 8 MB per detik. 5 / 8 = **0,625 detik**.

Selama itu terkirim 10 × 0,625 = 6,25 MB. Cocok dengan rumus b + r × t = 5 + 2 × 0,625 = 6,25. Setelahnya, lajunya turun menjadi 2 MB per detik.`
    },
    {
      petunjuk: 'Hitung isi untuk 20 ms dulu, lalu ada berapa paket tiap detik.',
      jawab: `- Isi: 64.000 × 0,02 = 1.280 bit = **160 byte**
- Paket: 160 + 40 = **200 byte**
- 50 paket per detik × 200 × 8 = **80 kbps**

Kepalanya menambah 25 persen, belum termasuk kepala Ethernet atau Wi-Fi. Paket yang lebih jarang akan lebih hemat, tetapi menambah penundaan.`
    },
    {
      petunjuk: 'Bandingkan tiap angka dengan 60. Lalu cari angka terbesarnya.',
      jawab: `Hanya **paket keempat** (90 ms) yang terlambat.

Supaya semuanya tepat waktu, suara harus diputar **90 ms** setelah dikirim, yaitu 30 ms lebih lambat. Ruginya, **semua** paket ikut tertunda, termasuk empat yang sebenarnya sudah siap pada 52 ms.

Untuk satu paket dari lima, mungkin sepadan. Kalau hanya satu dari seratus, lebih baik paket itu dibiarkan hilang dan ditutupi. Aplikasi panggilan mengubah penyangganya terus-menerus mengikuti keadaan jaringan.`
    },
    {
      petunjuk: 'Berapa detik video yang bisa ditimbun lebih dulu di masing-masing?',
      jawab: `**YouTube** memutar rekaman. Aplikasinya bisa menimbun puluhan detik ke depan, jadi paket yang hilang sempat dikirim ulang tanpa terasa. TCP memberi gambar yang utuh dan mudah melewati firewall.

**Rapat daring** tidak bisa menimbun, karena kalimatnya belum diucapkan. Kalau TCP menahan semua paket demi satu yang hilang, percakapan membeku, lalu terlambat terus. Lebih baik satu potongan suara hilang.

YouTube juga sering memakai QUIC, yang berjalan di atas UDP tetapi tetap mengirim ulang data yang hilang.`
    },
    {
      petunjuk: 'Ukur ping dua kali: saat sepi dan saat mengunggah.',
      jawab: `**Membuktikan**

1. Jalankan ping terus-menerus ke router, lalu ke 8.8.8.8, saat jaringannya sepi.
2. Mulai unggahan, dan lihat keduanya lagi.
3. Kalau ping ke 8.8.8.8 melonjak ratusan milidetik tetapi ping ke router tetap kecil, antreannya ada di jalur keluar. Itu bufferbloat.
4. Kalau ping ke **router** yang melonjak, masalahnya ada di Wi-Fi.

**Memperbaiki**

- Nyalakan SQM atau FQ-CoDel di router, dengan batas unggah sekitar 90 sampai 95 persen dari kecepatan sebenarnya.
- Batasi kecepatan unggah di aplikasi videonya, atau jadwalkan malam hari.

Ukur lagi setelah setiap perubahan.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-server-dns-web-mail',
  judul: 'Server DNS, Web & Mail',
  kategori: 'jaringan-komputer',
  tag: [
    'DNS',
    'zona',
    'rekaman A',
    'MX',
    'CNAME',
    'TTL',
    'nginx',
    'HTTP',
    'SMTP',
    'IMAP',
    'SPF',
    'DKIM',
    'DMARC',
    'administrasi server'
  ],
  ringkas: 'Tiga layanan yang membuat sebuah domain hidup: menemukan alamatnya, menampilkan halamannya, dan mengantarkan surelnya.',
  fungsi: `**Membeli domain baru setengah jalan. Halaman ini tentang membuatnya benar-benar berfungsi.**

Terpakai di:

- **Praktikum Jaringan** — administrasi server web, mail, dan DNS
- **Menayangkan aplikasimu** — mengarahkan domain ke server adalah pekerjaan DNS
- **Surel yang selalu masuk spam** — hampir selalu karena SPF, DKIM, atau DMARC belum benar
- **"Situsnya tidak bisa dibuka"** — cukup tiga perintah untuk tahu lapisan mana yang salah`,
  feynman: {
    inti: `Kamu membuka kantor baru.

**DNS** adalah buku telepon kota. Orang tahu nama kantormu, buku telepon memberi tahu alamatnya. Kalau kamu pindah, bukunya harus diperbarui. Salinan lama masih beredar beberapa jam.

**Server web** adalah resepsionis. Orang datang meminta sesuatu, ia mengambilkannya. Satu gedung bisa menampung beberapa perusahaan, dan resepsionis bertanya dulu: "mencari perusahaan yang mana?"

**Server mail** adalah kantor pos. Surat dikirim dari kantor pos ke kantor pos, lalu menunggu di kotakmu sampai kamu ambil. Karena siapa pun bisa menulis nama pengirim palsu di amplop, sekarang ada **stempel resmi** yang bisa diperiksa.`,
    istilah: [
      {
        awam: 'buku telepon',
        teknis: 'DNS'
      },
      {
        awam: 'salinan lama yang masih beredar',
        teknis: 'cache dan TTL'
      },
      {
        awam: '"mencari perusahaan yang mana?"',
        teknis: 'virtual host'
      },
      {
        awam: 'kantor pos ke kantor pos',
        teknis: 'SMTP'
      },
      {
        awam: 'mengambil surat dari kotak',
        teknis: 'IMAP atau POP3'
      },
      {
        awam: 'daftar kantor pos yang sah',
        teknis: 'SPF'
      },
      {
        awam: 'stempel resmi',
        teknis: 'DKIM'
      },
      {
        awam: 'petunjuk untuk surat palsu',
        teknis: 'DMARC'
      }
    ],
    uji: [
      'Kenapa perubahan DNS tidak langsung terlihat oleh semua orang?',
      'Bagaimana satu alamat IP bisa melayani banyak domain?',
      'Kenapa alamat pengirim di surel tidak bisa dipercaya begitu saja?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membaca rekaman DNS, menulis pengaturan dasar web, mengikuti percakapan SMTP, dan menemukan lapisan yang salah.',
    alat: [
      '`nslookup` di Windows, atau `dig` di Linux',
      'Python 3',
      'Mesin virtual Linux kalau ingin memasang server sungguhan'
    ],
    langkah: [
      {
        judul: 'Baca rekaman sebuah domain',
        isi: 'Jalankan `nslookup -type=MX example.com`, lalu ganti dengan A, TXT, dan NS.'
      },
      {
        judul: 'Tulis zona di kertas',
        isi: 'Domain, server nama, alamat web, dan server surel.'
      },
      {
        judul: 'Atur server web',
        isi: 'Satu blok server per domain, dengan `server_name` yang tepat.'
      },
      {
        judul: 'Ikuti percakapan SMTP',
        isi: 'Jalankan contoh kode. Server tiruannya berjalan di komputermu sendiri.'
      },
      {
        judul: 'Tambahkan SPF, DKIM, dan DMARC',
        isi: 'Mulai DMARC dengan `p=none` dan baca laporannya dulu.'
      },
      {
        judul: 'Periksa dari bawah ke atas',
        isi: 'Nama, lalu port, lalu jawaban HTTP.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan fungsi A, AAAA, CNAME, MX, NS, dan TXT',
      'Kamu bisa menyebut urutan percakapan SMTP',
      'Kamu tahu perintah pertama saat sebuah situs tidak bisa dibuka'
    ]
  },
  judulLogicSyntax: 'Bedah Pengaturan — kenapa begitu',
  konsep: `**Rekaman DNS**

| Jenis | Isinya | Contoh |
|---|---|---|
| A | alamat IPv4 | \`www\` ke 192.0.2.10 |
| AAAA | alamat IPv6 | \`www\` ke 2001:db8::10 |
| CNAME | nama lain | \`blog\` ke \`www.contoh.id\` |
| MX | server surel, dengan urutan | \`10 mail.contoh.id\` |
| NS | server yang memegang zona ini | \`ns1.contoh.id\` |
| TXT | teks bebas, dipakai SPF, DKIM, DMARC | \`v=spf1 ...\` |
| PTR | kebalikannya, dari alamat ke nama | sering diperiksa server surel |
| SOA | keterangan zona dan nomor serinya | – |

**Mencari sebuah nama**

1. Komputermu bertanya ke **resolver**, biasanya milik penyedia internet atau 8.8.8.8.
2. Kalau belum punya jawabannya, resolver bertanya ke **root**, lalu ke server **.id**, lalu ke server milik domainnya.
3. Jawabannya disimpan selama **TTL**.

Sebelum memindahkan server, **turunkan TTL** sehari sebelumnya, misalnya menjadi 300 detik. Setelah selesai, naikkan lagi.

**Dua aturan yang sering dilanggar**

- CNAME tidak boleh berdampingan dengan rekaman lain untuk nama yang sama. Karena itu domain utamanya sendiri tidak bisa memakai CNAME biasa.
- MX harus menunjuk ke **nama** yang punya rekaman A, bukan ke CNAME atau alamat IP.

**Server web**

- Browser mengirim kepala \`Host\`, dan server memilih blok yang cocok. Untuk HTTPS, nama itu dikirim lebih awal lewat SNI.
- Server web bisa menyajikan berkas langsung, atau meneruskan ke aplikasimu. Yang kedua disebut *reverse proxy*.
- Sertifikat HTTPS gratis tersedia dari Let's Encrypt, dan harus diperbarui secara otomatis.

**Perjalanan surel**

| Bagian | Tugas | Port |
|---|---|---|
| Aplikasi surel ke server | menyerahkan surat | 587 atau 465 |
| Server ke server | mengantar, setelah mencari MX | 25 |
| Mengambil dari kotak | IMAP, suratnya tetap di server | 993 |
| Mengambil dari kotak | POP3, biasanya dipindahkan | 995 |

**Tiga pelindung surel**

| Nama | Menjawab | Letaknya |
|---|---|---|
| SPF | server ini boleh mengirim atas nama domain itu? | TXT di domain |
| DKIM | isinya masih asli dan ditandatangani domain itu? | kunci publik di DNS |
| DMARC | kalau gagal, harus diapakan? Laporannya ke mana? | TXT di \`_dmarc\` |

DMARC juga mensyaratkan bahwa domain yang lolos SPF atau DKIM **cocok** dengan domain di baris From yang dibaca orang.

**Memeriksa dari bawah ke atas**

| Pertanyaan | Perintah |
|---|---|
| Namanya ketemu? | \`nslookup www.contoh.id\` |
| Portnya terbuka? | \`Test-NetConnection www.contoh.id -Port 443\` |
| Servernya menjawab? | \`curl -I https://www.contoh.id\` |
| Layanannya hidup? | \`systemctl status nginx\` |
| Apa kata lognya? | \`journalctl -u nginx -n 50\` |

**Pengaman minimum**: jangan izinkan server surelmu meneruskan surat dari siapa saja (*open relay*), batasi siapa yang boleh menyalin zona, tutup port yang tidak dipakai, dan pasang pembaruan.`,
  logicSyntax: [
    {
      bahasa: 'bash',
      kode: `; berkas zona contoh.id (BIND)
$TTL 3600
@     IN SOA ns1.contoh.id. admin.contoh.id. (
        2026122801 ; nomor seri: naikkan setiap kali berubah
        3600       ; server kedua memeriksa tiap jam
        900        ; coba lagi kalau gagal
        1209600    ; berhenti menjawab setelah dua minggu
        300 )      ; lama menyimpan jawaban "tidak ada"
@     IN NS  ns1.contoh.id.
ns1   IN A   192.0.2.53
@     IN A   192.0.2.10
www   IN CNAME contoh.id.
@     IN MX 10 mail.contoh.id.
mail  IN A   192.0.2.25
@     IN TXT "v=spf1 ip4:192.0.2.25 -all"`,
      penjelasan: `Pengaturan ini ditulis menurut dokumentasi BIND dan **tidak dijalankan** untuk catatan ini. Alamat 192.0.2.x memang khusus untuk contoh.

**Titik di akhir nama sangat penting.** \`mail.contoh.id\` tanpa titik dibaca sebagai \`mail.contoh.id.contoh.id\`. Ini kesalahan nomor satu saat menulis zona.

**Nomor seri** harus naik setiap kali ada perubahan. Kalau lupa, server kedua mengira tidak ada yang baru dan tetap menyajikan data lama. Kebiasaan yang baik: tanggal ditambah nomor urut dua angka.

\`-all\` di SPF berarti selain alamat itu ditolak. Selama masih mencoba, pakai \`~all\`.`
    },
    {
      bahasa: 'bash',
      kode: `server {
    listen 80;
    server_name contoh.id www.contoh.id;
    return 301 https://contoh.id$request_uri;
}
server {
    listen 443 ssl;
    server_name contoh.id www.contoh.id;
    ssl_certificate     /etc/letsencrypt/live/contoh.id/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/contoh.id/privkey.pem;

    root /var/www/contoh;
    location / { try_files $uri $uri/ =404; }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}`,
      penjelasan: `Ini pengaturan nginx, juga tidak dijalankan di sini. Blok pertama hanya memindahkan pengunjung HTTP ke HTTPS.

\`proxy_pass\` meneruskan \`/api/\` ke aplikasi yang mendengarkan di 127.0.0.1. Karena alamat itu hanya bisa dijangkau dari server itu sendiri, aplikasimu tidak pernah terbuka langsung ke internet.

Tanpa \`X-Forwarded-For\`, aplikasimu mengira semua pengunjung berasal dari 127.0.0.1. Setelah mengubah apa pun, jalankan \`nginx -t\` dulu. Perintah itu memeriksa pengaturan tanpa mematikan yang sedang berjalan.`
    }
  ],
  kode: {
    python: String.raw`import smtplib, socket, socketserver, struct, threading
from email.message import EmailMessage

ZONA = {("www.contoh.test", 1): ["192.0.2.10"],
        ("contoh.test", 15): [(20, "cadangan.contoh.test"), (10, "mail.contoh.test")]}
JENIS = {1: "A", 15: "MX"}

def nama_ke_byte(nama):
    return b"".join(bytes([len(b)]) + b.encode() for b in nama.split(".")) + b"\0"

def baca_nama(data, i):
    bagian = []
    while data[i]:
        if data[i] >= 192:                                    # penunjuk ke nama yang sudah ditulis
            bagian.append(baca_nama(data, struct.unpack_from("!H", data, i)[0] & 0x3FFF)[0])
            return ".".join(bagian), i + 2
        bagian.append(data[i + 1:i + 1 + data[i]].decode()); i += data[i] + 1
    return ".".join(bagian), i + 1

class ServerDNS(socketserver.BaseRequestHandler):
    def handle(self):
        data, soket = self.request
        nama, akhir = baca_nama(data, 12)
        jenis = struct.unpack_from("!H", data, akhir)[0]
        isi, ada = ZONA.get((nama, jenis), []), any(n == nama for n, _ in ZONA)
        jawab = struct.pack("!HHHHHH", struct.unpack_from("!H", data)[0],
                            0x8400 | (0 if ada else 3), 1, len(isi), 0, 0) + data[12:akhir + 4]
        for x in isi:
            r = socket.inet_aton(x) if jenis == 1 else struct.pack("!H", x[0]) + nama_ke_byte(x[1])
            jawab += struct.pack("!HHHIH", 0xC00C, jenis, 1, 300, len(r)) + r
        soket.sendto(jawab, self.client_address)

def tanya(alamat, nama, jenis):
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.settimeout(3)
    s.sendto(struct.pack("!HHHHHH", 7, 0x0100, 1, 0, 0, 0) + nama_ke_byte(nama) + struct.pack("!HH", jenis, 1), alamat)
    d = s.recv(512); s.close()
    if d[3] & 15 == 3: return "NXDOMAIN (nama tidak ada)"
    _, i = baca_nama(d, 12); i += 4; hasil = []
    for _ in range(struct.unpack_from("!H", d, 6)[0]):
        _, i = baca_nama(d, i)
        n = struct.unpack_from("!H", d, i + 8)[0]; i += 10
        hasil.append(socket.inet_ntoa(d[i:i+n]) if jenis == 1
                     else (struct.unpack_from("!H", d, i)[0], baca_nama(d, i + 2)[0]))
        i += n
    return sorted(hasil)

catatan = []
class ServerSMTP(socketserver.StreamRequestHandler):
    def balas(self, teks):
        catatan.append("S: " + teks); self.wfile.write(teks.encode() + b"\r\n")
    def handle(self):
        self.balas("220 mail.contoh.test siap")
        while baris := self.rfile.readline().decode().strip():
            catatan.append("K: " + baris); kata = baris.upper()
            if kata.startswith(("EHLO", "HELO", "MAIL")): self.balas("250 OK")
            elif kata.startswith("RCPT"):
                self.balas("250 OK" if "@contoh.test>" in baris else "550 bukan domain kami, tidak diteruskan")
            elif kata == "DATA":
                self.balas("354 kirim isinya, akhiri dengan titik")
                while self.rfile.readline() != b".\r\n": pass
                self.balas("250 diterima")
            elif kata == "RSET": self.balas("250 OK")
            elif kata == "QUIT": self.balas("221 selesai"); return

dns = socketserver.UDPServer(("127.0.0.1", 0), ServerDNS)
smtp = socketserver.ThreadingTCPServer(("127.0.0.1", 0), ServerSMTP)
for s in (dns, smtp): threading.Thread(target=s.serve_forever, daemon=True).start()

for nama, jenis in (("www.contoh.test", 1), ("contoh.test", 15), ("salah.contoh.test", 1)):
    print(f"{JENIS[jenis]:<3}{nama:<19}", tanya(dns.server_address, nama, jenis))
print("Surat diantar ke:", tanya(dns.server_address, "contoh.test", 15)[0][1], "(angka MX terkecil)\n")

m = EmailMessage(); m["From"] = "rina@asal.test"; m["Subject"] = "Halo"; m.set_content("Isi surat")
with smtplib.SMTP(*smtp.server_address, local_hostname="laptop.test") as k:
    k.send_message(m, to_addrs=["budi@contoh.test"])
    try: k.send_message(m, to_addrs=["orang@lain.test"])
    except smtplib.SMTPRecipientsRefused: pass
print("\n".join(catatan))
for s in (dns, smtp): s.shutdown(); s.server_close()`
  },
  output: `A  www.contoh.test     ['192.0.2.10']
MX contoh.test         [(10, 'mail.contoh.test'), (20, 'cadangan.contoh.test')]
A  salah.contoh.test   NXDOMAIN (nama tidak ada)
Surat diantar ke: mail.contoh.test (angka MX terkecil)

S: 220 mail.contoh.test siap
K: ehlo laptop.test
S: 250 OK
K: mail FROM:<rina@asal.test>
S: 250 OK
K: rcpt TO:<budi@contoh.test>
S: 250 OK
K: data
S: 354 kirim isinya, akhiri dengan titik
S: 250 diterima
K: mail FROM:<rina@asal.test>
S: 250 OK
K: rcpt TO:<orang@lain.test>
S: 550 bukan domain kami, tidak diteruskan
K: rset
S: 250 OK
K: QUIT
S: 221 selesai`,
  proyek: [
    {
      nama: 'ping google.com menguji dua hal sekaligus (Praktikum Jarkom, pertemuan 2)',
      isi: `Kelompokku membuktikan sambungan internet dengan \`ping google.com\`. Kalau berhasil, sebenarnya **dua** hal sudah terbukti: namanya bisa diterjemahkan, dan alamatnya bisa dijangkau.

Kalau gagal, perintah itu tidak memberi tahu yang mana. Karena itu urutan yang lebih baik: \`ping 8.8.8.8\` dulu. Kalau ini berhasil tetapi \`ping google.com\` gagal, sambungannya sehat dan yang salah adalah DNS. Di MikroTik, biasanya karena server DNS-nya belum diisi.`
    },
    {
      nama: 'Server yang menolak menjadi tukang pos orang lain (percobaan untuk catatan ini)',
      isi: `Server SMTP di contoh kode kubuat sendiri, dan hanya mendengarkan di 127.0.0.1. Surat untuk \`contoh.test\` diterima. Surat untuk \`lain.test\` dijawab **550**.

Penolakan itu bukan hiasan. Server yang meneruskan surat ke mana saja akan ditemukan pengirim spam, dan alamatnya segera masuk daftar hitam. Perhatikan juga baris \`MAIL FROM\`. Server tiruan ini menerima alamat pengirim apa pun tanpa memeriksanya, dan memang begitulah SMTP aslinya. SPF, DKIM, dan DMARC ditambahkan belakangan untuk menutup lubang itu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Lupa titik di akhir nama di berkas zona.',
      kenapa: 'Nama tanpa titik dianggap belum lengkap, jadi domainnya ditambahkan sekali lagi.',
      benar: 'Tulis mail.contoh.id. dengan titik, atau cukup mail.'
    },
    {
      salah: 'Memindahkan server tanpa menurunkan TTL dulu.',
      kenapa: 'Sebagian pengunjung masih diarahkan ke server lama selama TTL lama belum habis.',
      benar: 'Turunkan TTL lebih dulu, dan biarkan server lama hidup sampai lalu lintasnya habis.'
    },
    {
      salah: 'Langsung memasang DMARC p=reject.',
      kenapa: 'Surel sah dari layanan lain, misalnya sistem tagihan, ikut ditolak.',
      benar: 'Mulai dari p=none, baca laporannya, betulkan, baru perketat.'
    },
    {
      salah: 'Membuka port aplikasi langsung ke internet.',
      kenapa: 'Aplikasinya harus mengurus HTTPS, batas permintaan, dan serangan sendirian.',
      benar: 'Dengarkan di 127.0.0.1, dan letakkan nginx di depannya.'
    }
  ],
  analogi: `Membuka warung baru di kota.

Kamu mendaftarkan alamatnya ke peta kota (**DNS**). Orang yang punya peta lama masih datang ke tempat lama beberapa hari (**TTL**).
Di depan ada pelayan yang menerima tamu (**server web**). Tamu tidak pernah masuk ke dapur, pelayanlah yang menyampaikan pesanan (**reverse proxy**).
Surat-surat datang lewat kantor pos (**server mail**). Kantor posmu hanya menerima surat untuk alamatmu, dan menolak mengantarkan surat orang asing ke orang asing.`,
  latihan: [
    'Tulis rekaman DNS untuk toko.id: web di 192.0.2.80, blog di layanan luar bernama toko.blogku.com, dan surel dengan dua server, utama dan cadangan.',
    'Situsmu tidak bisa dibuka. nslookup memberi alamat yang benar, Test-NetConnection ke port 443 berhasil, tetapi curl menjawab 502. Lapisan mana yang salah, dan apa yang kamu periksa?',
    'Urutkan perintah SMTP ini dan beri artinya: DATA, QUIT, EHLO, RCPT TO, MAIL FROM.',
    'Sebuah domain hanya mengirim surel lewat server 192.0.2.25. Tulis SPF dan DMARC-nya, dimulai dari yang paling aman untuk dicoba.',
    'Kamu akan memindahkan server besok malam. TTL saat ini 86400. Tulis jadwal langkahnya supaya pengunjung tidak merasakan apa-apa.'
  ],
  kunci: [
    {
      petunjuk: 'Web memakai A, nama luar memakai CNAME, surel memakai MX yang menunjuk ke nama.',
      jawab: `| Nama | Jenis | Isi |
|---|---|---|
| toko.id | A | 192.0.2.80 |
| www.toko.id | CNAME | toko.id |
| blog.toko.id | CNAME | toko.blogku.com |
| toko.id | MX 10 | mail1.toko.id |
| toko.id | MX 20 | mail2.toko.id |
| mail1.toko.id | A | 192.0.2.25 |
| mail2.toko.id | A | 192.0.2.26 |

Angka MX yang **lebih kecil** dicoba lebih dulu. Alamat kedua server surel di sini hanya contoh. Layanan blognya juga harus diberi tahu bahwa ia melayani \`blog.toko.id\`.`
    },
    {
      petunjuk: '502 berarti nginx hidup, tetapi ada yang tidak menjawabnya.',
      jawab: `DNS benar, portnya terbuka, dan nginx menjawab. Jadi yang salah adalah **aplikasi di belakang nginx**. 502 berarti Bad Gateway.

Yang diperiksa:

1. Apakah aplikasinya hidup? \`systemctl status nama-aplikasi\`
2. Apakah ia mendengarkan di port yang ditulis di \`proxy_pass\`? \`ss -ltnp\`
3. Apa kata log nginx? Biasanya tertulis *connection refused* di \`/var/log/nginx/error.log\`.
4. Apa kata log aplikasinya? Mungkin mati karena basis datanya tidak tersambung.`
    },
    {
      petunjuk: 'Mulai dari perkenalan, lalu amplop, baru isinya.',
      jawab: `1. \`EHLO\`: memperkenalkan diri dan menanyakan kemampuan server
2. \`MAIL FROM\`: pengirim di amplop
3. \`RCPT TO\`: penerima, boleh diulang untuk banyak orang
4. \`DATA\`: isi surat, diakhiri satu baris berisi titik
5. \`QUIT\`: selesai

Pengirim di \`MAIL FROM\` dan baris \`From:\` di dalam isi surat boleh **berbeda**. DMARC dibuat untuk memeriksa kecocokan itu.`
    },
    {
      petunjuk: 'Untuk DMARC, mulai dari yang hanya meminta laporan.',
      jawab: `**SPF**, di \`contoh.id\`: \`v=spf1 ip4:192.0.2.25 ~all\`

**DMARC**, di \`_dmarc.contoh.id\`: \`v=DMARC1; p=none; rua=mailto:laporan@contoh.id\`

\`~all\` menandai pengirim lain sebagai mencurigakan tanpa langsung menolaknya. \`p=none\` tidak mengubah nasib surat, hanya mengirim laporan ke alamat \`rua\`.

Setelah beberapa minggu laporannya bersih, ubah SPF menjadi \`-all\`, lalu DMARC menjadi \`p=quarantine\`, dan terakhir \`p=reject\`. Pasang DKIM juga, karena SPF gagal saat surat diteruskan oleh server lain.`
    },
    {
      petunjuk: '86400 detik adalah 24 jam. Kapan TTL harus diturunkan supaya semua salinan lama sudah habis?',
      jawab: `1. **Malam ini, minimal 24 jam sebelumnya**: turunkan TTL menjadi 300. Salinan lama masih membawa TTL 86400, jadi harus ditunggu habis.
2. **Besok siang**: siapkan server baru, salin datanya, lalu uji lewat berkas hosts di laptopmu tanpa mengubah DNS.
3. **Besok malam**: hentikan penulisan data di server lama, salin perubahan terakhir, lalu ubah rekaman A.
4. **Lima menit kemudian**: periksa dari beberapa jaringan yang berbeda.
5. **Beberapa hari**: biarkan server lama hidup, sebaiknya meneruskan permintaan ke server baru. Sebagian resolver tidak menaati TTL.
6. **Setelah stabil**: naikkan TTL kembali, lalu matikan server lama.

Kalau penulisan data tidak dihentikan di langkah 3, pesanan yang masuk ke server lama bisa tertinggal.`
    }
  ]
});

TOPICS.push({
  id: 'jarkom-tcp-udp',
  judul: 'TCP & UDP: Jendela, Pengiriman Ulang & Kendali Kemacetan',
  kategori: 'jaringan-komputer',
  tag: [
    'TCP',
    'UDP',
    'jendela geser',
    'kendali aliran',
    'kendali kemacetan',
    'slow start',
    'AIMD',
    'RTO',
    'port',
    'soket'
  ],
  ringkas: 'Bagaimana TCP mengirim cepat tanpa membanjiri penerima maupun jaringannya, dan kapan UDP lebih tepat.',
  fungsi: `**Tidak ada yang memberi tahu TCP seberapa cepat jaringannya. Ia harus menebak, lalu memperbaiki tebakannya terus-menerus.**

Terpakai di:

- **Mengunduh berkas** — kecepatannya naik perlahan di detik-detik pertama karena slow start
- **Permainan daring dan panggilan video** — memilih UDP, karena data yang terlambat sudah tidak berguna
- **DNS** — satu pertanyaan, satu jawaban, biasanya lewat UDP
- **HTTP/3** — berjalan di atas QUIC, dan QUIC memakai UDP`,
  feynman: {
    inti: `Kamu mengirim kardus lewat jalan yang tidak kamu kenal, ke gudang yang tidak kamu lihat.

Ada dua hal yang bisa penuh. **Gudangnya** bisa penuh, dan penjaganya akan memberi tahu sisa tempatnya. **Jalannya** bisa macet, dan tidak ada yang memberi tahu. Kamu hanya tahu karena ada kardus yang tidak pernah sampai.

Jadi kamu mulai dengan sedikit. Kalau semua sampai, kirim lebih banyak. Begitu ada yang hilang, kurangi. Lalu naik lagi pelan-pelan.`,
    istilah: [
      {
        awam: 'sisa tempat di gudang',
        teknis: 'jendela penerima (rwnd)'
      },
      {
        awam: 'batas dugaanmu tentang jalannya',
        teknis: 'jendela kemacetan (cwnd)'
      },
      {
        awam: 'mulai sedikit lalu berlipat',
        teknis: 'slow start'
      },
      {
        awam: 'naik pelan, turun setengah',
        teknis: 'AIMD'
      },
      {
        awam: 'kartu "sudah sampai nomor sekian"',
        teknis: 'ACK kumulatif'
      }
    ],
    uji: [
      'Apa bedanya gudang yang penuh dan jalan yang macet bagi pengirim?',
      'Kenapa tiga ACK kembar dianggap lebih ringan daripada habis waktu?',
      'Kenapa panggilan video tidak meminta ulang gambar yang hilang?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung laju maksimum dari ukuran jendela, menggambar grafik cwnd, dan memilih TCP atau UDP.',
    alat: [
      'Kertas berpetak',
      'Python 3',
      'Wireshark, kalau ingin melihat aslinya'
    ],
    langkah: [
      {
        judul: 'Kenali portnya',
        isi: 'Alamat IP menunjuk mesin, port menunjuk programnya.'
      },
      {
        judul: 'Hitung jendela yang berlaku',
        isi: 'Ambil yang terkecil dari rwnd dan cwnd.'
      },
      {
        judul: 'Bagi dengan waktu bolak-balik',
        isi: 'Hasilnya laju tertinggi yang mungkin.'
      },
      {
        judul: 'Gambar cwnd per putaran',
        isi: 'Berlipat dua sampai ambang, lalu tambah satu.'
      },
      {
        judul: 'Tandai kejadian hilang',
        isi: 'Tiga ACK kembar: turun setengah. Habis waktu: kembali ke satu.'
      }
    ],
    cek: [
      'Kamu bisa menghitung laju dari jendela 64 KB dan RTT 100 ms',
      'Kamu bisa menggambar cwnd untuk 10 putaran'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Dua protokol di lapisan transport**

| | TCP | UDP |
|---|---|---|
| Sambungan | dibuka dulu dengan jabat tangan tiga langkah | langsung kirim |
| Urutan dan kelengkapan | dijamin | tidak dijamin |
| Kendali aliran dan kemacetan | ada | tidak ada |
| Kepala paket | paling sedikit 20 byte | 8 byte |
| Cocok untuk | web, surel, berkas | DNS, suara, permainan |

**Nomor urut dan ACK**

TCP memberi nomor pada setiap **byte**. \`ACK 5000\` berarti "semua sebelum byte 5000 sudah kuterima, kirim mulai dari 5000". Karena bersifat kumulatif, satu ACK yang hilang tidak masalah asalkan ACK berikutnya sampai.

**Jendela geser**

Kalau pengirim menunggu ACK untuk setiap paket, jalurnya lebih banyak menganggur. Dengan jendela, pengirim boleh punya beberapa paket yang belum dijawab sekaligus.

\`laju maksimum = jendela / RTT\`

Jendela 65.535 byte dengan RTT 100 ms hanya memberi sekitar **5,2 Mbps**, walaupun kabelnya 1 Gbps. Karena itu ada opsi *window scaling*.

**Kendali aliran: menjaga penerima**

Penerima menulis sisa penyangganya di setiap ACK (\`rwnd\`). Kalau rwnd = 0, pengirim berhenti dan sesekali mengintip.

**Kendali kemacetan: menjaga jaringan**

Yang boleh dikirim adalah **min(rwnd, cwnd)**. Pada TCP Reno:

- **Slow start**: cwnd berlipat dua setiap RTT, sampai mencapai ambang \`ssthresh\`
- **Congestion avoidance**: setelah itu tambah 1 segmen setiap RTT
- **Tiga ACK kembar**: ssthresh = cwnd / 2, lalu cwnd = ssthresh. Paketnya langsung dikirim ulang
- **Habis waktu**: ssthresh = cwnd / 2, lalu cwnd = 1

Tiga ACK kembar berarti paket sesudahnya masih sampai, jadi jalannya belum lumpuh. Habis waktu berarti tidak ada kabar sama sekali.

Linux kini memakai **CUBIC** sebagai bawaan. Bentuk naiknya berbeda, tetapi gagasannya sama: naik sampai ada tanda macet, lalu mundur.

**Kapan mengirim ulang?**

RTO dihitung dari rata-rata RTT ditambah empat kali simpangannya. Terlalu pendek menyebabkan kiriman ganda. Terlalu panjang membuatnya lama menganggur.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def laju_mbps(jendela_byte, rtt_ms):
    return jendela_byte * 8 / (rtt_ms / 1000) / 1e6

for rtt in (1, 20, 100, 250):
    print(f"RTT {rtt:>3} ms: {laju_mbps(65535, rtt):7.1f} Mbps")`,
      penjelasan: 'Jendelanya sama, tetapi lajunya turun seiring jarak. Itu sebabnya server di benua lain terasa lambat walaupun internetmu cepat, dan kenapa CDN menaruh salinan di dekatmu.'
    },
    {
      bahasa: 'python',
      kode: `srtt, simpangan = 100.0, 10.0
for rtt in (102, 98, 180, 175, 101):
    simpangan = 0.75 * simpangan + 0.25 * abs(srtt - rtt)
    srtt = 0.875 * srtt + 0.125 * rtt
    print(f"RTT {rtt:>3}  rata-rata {srtt:6.1f}  RTO {srtt + 4 * simpangan:6.1f} ms")`,
      penjelasan: `Satu lonjakan ke 180 langsung menaikkan RTO dengan tajam, karena simpangannya membesar. TCP menjadi lebih sabar justru saat jaringannya tidak menentu.

RFC 6298 juga menyarankan RTO paling kecil 1 detik. Batas itu tidak dipakai di contoh ini supaya perubahannya terlihat.`
    }
  ],
  kode: {
    python: String.raw`def reno(putaran, kejadian, ssthresh=16):
    cwnd, riwayat = 1, []
    for r in range(1, putaran + 1):
        k = kejadian.get(r, "")
        fase = "slow start" if cwnd < ssthresh else "avoidance"
        riwayat.append((r, cwnd, ssthresh, fase, k))
        if k == "3 ACK kembar":
            ssthresh = max(cwnd // 2, 2)
            cwnd = ssthresh
        elif k == "habis waktu":
            ssthresh = max(cwnd // 2, 2)
            cwnd = 1
        elif cwnd < ssthresh:
            cwnd = min(cwnd * 2, ssthresh)
        else:
            cwnd += 1
    return riwayat

hasil = reno(20, {9: "3 ACK kembar", 14: "habis waktu"})
print("RTT  cwnd  ambang  fase")
for r, c, s, fase, k in hasil:
    print(f"{r:>3}  {c:>4}  {s:>6}  {fase:<11}{'#' * c} {k}")

total = sum(c for _, c, *_ in hasil)
print(f"\nTerkirim {total} segmen x 1460 byte = {total * 1460 / 1000:.0f} KB dalam 20 RTT")
print(f"Laju rata-rata pada RTT 50 ms: {total * 1460 * 8 / (20 * 0.05) / 1e6:.2f} Mbps")`
  },
  output: `RTT  cwnd  ambang  fase
  1     1      16  slow start # 
  2     2      16  slow start ## 
  3     4      16  slow start #### 
  4     8      16  slow start ######## 
  5    16      16  avoidance  ################ 
  6    17      16  avoidance  ################# 
  7    18      16  avoidance  ################## 
  8    19      16  avoidance  ################### 
  9    20      16  avoidance  #################### 3 ACK kembar
 10    10      10  avoidance  ########## 
 11    11      10  avoidance  ########### 
 12    12      10  avoidance  ############ 
 13    13      10  avoidance  ############# 
 14    14      10  avoidance  ############## habis waktu
 15     1       7  slow start # 
 16     2       7  slow start ## 
 17     4       7  slow start #### 
 18     7       7  avoidance  ####### 
 19     8       7  avoidance  ######## 
 20     9       7  avoidance  ######### 

Terkirim 196 segmen x 1460 byte = 286 KB dalam 20 RTT
Laju rata-rata pada RTT 50 ms: 2.29 Mbps`,
  proyek: [
    {
      nama: 'Menebak kecepatan jalur (percobaan untuk catatan ini)',
      isi: `Grafik di contoh kode berbentuk gigi gergaji. Setiap puncaknya adalah tebakan TCP yang ternyata terlalu berani.

Bandingkan dua kejadiannya. Setelah tiga ACK kembar, cwnd turun dari 20 ke 10 dan langsung melanjutkan. Setelah habis waktu, cwnd jatuh ke 1 dan harus memanjat lagi dari awal.

Kalau kamu punya rekaman Wireshark dari praktikum, buka Statistics, TCP Stream Graphs, lalu Window Scaling. Bentuk naik turunnya bisa kamu lihat sendiri.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyamakan kendali aliran dengan kendali kemacetan.',
      kenapa: 'Yang pertama menjaga **penerima**, dan batasnya diberitahukan. Yang kedua menjaga **jaringan**, dan batasnya harus ditebak.',
      benar: 'Ingat bahwa keduanya berlaku bersamaan: min(rwnd, cwnd).'
    },
    {
      salah: 'Mengira slow start itu lambat.',
      kenapa: 'Awalnya memang kecil, tetapi naiknya **berlipat dua** setiap RTT.',
      benar: 'Yang naik lambat justru congestion avoidance.'
    },
    {
      salah: 'Memakai UDP lalu mengira datanya pasti sampai.',
      kenapa: 'UDP tidak memberi tahu apa pun kalau paketnya hilang.',
      benar: 'Kalau kelengkapan penting, pakai TCP atau QUIC, atau buat pemeriksaan sendiri di aplikasi.'
    }
  ],
  analogi: `Mengisi ember lewat selang yang tidak kelihatan.

Temanmu di ujung sana berteriak sisa ruang embernya. Itu **rwnd**. Selangnya sendiri bisa bocor kalau tekanannya berlebihan, dan tidak ada yang berteriak soal itu. Itu **cwnd**. Kamu membuka keran sedikit demi sedikit sampai terdengar bocor, lalu menutupnya setengah.`,
  latihan: [
    'Jendela 32.000 byte dan RTT 40 ms. Berapa laju maksimumnya dalam Mbps?',
    'cwnd mulai dari 1 dan ssthresh 8. Tulis cwnd untuk 7 putaran pertama tanpa ada yang hilang.',
    'cwnd sedang 24. Berapa cwnd dan ssthresh setelah tiga ACK kembar? Berapa setelah habis waktu?',
    'Pilih TCP atau UDP untuk: mengirim tugas, panggilan suara, pertanyaan DNS, dan posisi pemain dalam permainan. Beri alasannya.',
    'Penerima mengirim ACK 1000, 2000, 2000, 2000, 2000. Apa yang terjadi, dan byte mana yang dikirim ulang?'
  ],
  kunci: [
    {
      petunjuk: 'Jendela dikali 8, dibagi RTT dalam detik.',
      jawab: '32.000 × 8 = 256.000 bit. Dibagi 0,04 detik = 6.400.000 bit per detik, yaitu **6,4 Mbps**.'
    },
    {
      petunjuk: 'Berlipat dua sampai 8, lalu tambah satu.',
      jawab: `**1, 2, 4, 8, 9, 10, 11.**

Pada putaran keempat cwnd mencapai ambang, jadi sesudahnya naik satu per putaran.`
    },
    {
      petunjuk: 'Ambang barunya sama pada kedua kasus.',
      jawab: `| Kejadian | ssthresh | cwnd |
|---|---|---|
| Tiga ACK kembar | 12 | 12 |
| Habis waktu | 12 | 1 |

Setelah habis waktu, slow start mulai lagi dari 1 dan berhenti berlipat di 12.`
    },
    {
      petunjuk: 'Mana yang lebih buruk: terlambat atau hilang?',
      jawab: `- **Mengirim tugas**: TCP. Satu byte yang hilang merusak berkasnya
- **Panggilan suara**: UDP. Suara yang datang terlambat tidak berguna, dan jeda lebih mengganggu daripada hilang sedikit
- **DNS**: UDP untuk kebanyakan pertanyaan, karena satu bolak-balik sudah selesai. TCP dipakai kalau jawabannya besar
- **Posisi pemain**: UDP. Posisi terbaru menggantikan yang lama, jadi tidak perlu mengulang`
    },
    {
      petunjuk: 'ACK 2000 pertama itu biasa. Hitung kembarannya.',
      jawab: `ACK 2000 muncul empat kali: satu asli dan **tiga kembar**. Artinya segmen yang mulai dari byte **2000** hilang, sementara segmen-segmen sesudahnya sampai.

Pengirim langsung mengirim ulang segmen dari byte 2000 tanpa menunggu habis waktu. Ini disebut *fast retransmit*. Setelah itu cwnd diturunkan setengah.

Begitu lubangnya terisi, ACK berikutnya bisa langsung melompat jauh, karena segmen sesudahnya sudah disimpan penerima.`
    }
  ]
});
