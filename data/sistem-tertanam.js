/* ============================================================
   sistem-tertanam.js — materi Pemrograman Sistem Tertanam
   (IF21605, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (2 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim di mata kuliah sistem tertanam dan dari rujukan:

     - Elecia White, Making Embedded Systems (O'Reilly)
     - Lembar data ATmega328P (Microchip) dan dokumentasi
       Arduino untuk analogRead, analogWrite, dan millis
     - Jack Ganssle, "A Guide to Debouncing"
     - Liu & Layland (1973) untuk penjadwalan rate-monotonic
     - Kasus inversi prioritas Mars Pathfinder (1997)

   Belum ada tugas mikrokontroler di folder kuliah. Karena itu
   bagian "Dari Proyekku" memindahkan proyek yang sudah ada ke
   konteks sistem tertanam: kontroler fuzzy lampu lalu lintas
   (Logika Fuzzy), game ular Java Swing (PBO), program deadlock
   pthread (Sistem Operasi), dan tugas prosesor (Orkom).
   Kontroler fuzzy itu benar-benar ditulis ulang dalam C, dan
   hasilnya dicocokkan dengan keluaran skfuzzy aslinya.

   Semua contoh kode ditulis dalam C dan dijalankan di laptop
   dengan gcc (MSYS2), bukan di papan mikrokontroler. Register
   dan interupsi disimulasikan dengan variabel dan pemanggilan
   fungsi, sedangkan angka perangkat (16 MHz, ADC 10-bit,
   memori) mengikuti Arduino Uno. Isi `output` disalin dari
   hasil eksekusinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - UART, I2C, SPI & MQTT

   TAMBAHAN 30 Des 2026: mata kuliah ini juga menjadi
   Mikrokontroler di Teknik Komputer. Tiga pokok bahasan dari
   silabus Teknik Komputer yang belum ada ditambahkan:
   - Memilih Mikrokontroler: AVR, ARM Cortex-M & ESP32
   - ADC & DAC dari Dalam
   - DMA, Buffer Ganda & Handshaking
   ============================================================ */

TOPICS.push({
  id: 'tertanam-mikrokontroler',
  judul: 'Mikrokontroler, Memori & Register',
  kategori: 'tertanam',
  tag: ['sistem tertanam', 'mikrokontroler', 'ATmega328P', 'flash', 'SRAM', 'EEPROM', 'register', 'manipulasi bit'],
  ringkas: 'Sistem tertanam adalah komputer kecil yang dibuat untuk satu tugas; memprogramnya berarti bekerja dengan memori ber-kilobyte dan mengendalikan perangkat keras lewat bit-bit di register.',

  fungsi: `**Memahami komputer kecil yang tersembunyi di dalam hampir semua alat elektronik, dan cara menulis program yang muat dan berjalan di sana.**

Terpakai di:

- **Perangkat rumah** — mesin cuci, rice cooker, remote, termostat
- **Kendaraan** — unit kendali mesin, ABS, sensor tekanan ban
- **Jaringan** — router dan switch yang menjalankan firmware
- **IoT** — sensor suhu, kelembapan, dan meteran pintar yang melapor ke server

Programmer sistem tertanam harus tahu persis berapa byte memori yang dipakai programnya dan bit mana yang menyalakan perangkat keras tertentu.`,

  feynman: {
    inti: `Laptop itu seperti **dapur restoran besar**: banyak koki, gudang bahan raksasa, dan bisa memasak menu apa saja. Mikrokontroler seperti **kompor portabel penjual martabak**. Kecil, murah, hemat gas, dan hanya untuk satu menu, tetapi dikerjakan setiap hari tanpa mogok.

Karena kecil, **tempatnya sangat terbatas**. Arduino Uno hanya punya 2 KB memori kerja, kira-kira seukuran satu halaman teks. Kamu harus menghitung setiap variabel, seperti penjual martabak yang menghitung telur di gerobaknya.

Cara mengendalikan alat juga berbeda. Lampu, motor, dan buzzer dihubungkan ke **register**, yaitu deretan saklar kecil (bit) di dalam chip. Menyalakan lampu berarti mengubah **satu bit** menjadi 1 tanpa menyentuh saklar lain.`,
    istilah: [
      { awam: 'komputer kecil untuk satu tugas', teknis: 'sistem tertanam (embedded system)' },
      { awam: 'otak + memori + kaki-kaki dalam satu chip', teknis: 'mikrokontroler (MCU)' },
      { awam: 'tempat program disimpan permanen', teknis: 'memori flash' },
      { awam: 'meja kerja sementara, hilang saat listrik mati', teknis: 'SRAM' },
      { awam: 'deretan saklar kecil di dalam chip', teknis: 'register' }
    ],
    uji: [
      'Kenapa array 500 float bisa membuat Arduino Uno macet padahal di laptop tidak masalah?',
      'Apa bedanya PORTB = (1 shl 5) dengan PORTB |= (1 shl 5)? (shl = geser kiri)',
      'Data apa yang sebaiknya disimpan di flash, di SRAM, dan di EEPROM?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung anggaran memori sebuah program mikrokontroler dan mengubah bit tertentu di register tanpa mengganggu bit lain.',
    alat: ['gcc di laptop (simulasi)', 'Lembar data mikrokontroler', 'Opsional: Arduino Uno dan Arduino IDE'],
    langkah: [
      { judul: 'Kenali peta memori chip',
        isi: `Cari di lembar data ukuran flash, SRAM, dan EEPROM. Untuk ATmega328P: 32 KB flash (0,5 KB dipakai bootloader Arduino), 2 KB SRAM, 1 KB EEPROM.` },
      { judul: 'Hitung anggaran SRAM',
        isi: `Daftar semua variabel global, buffer, dan array beserta ukurannya. Sisakan ruang untuk stack. Kalau totalnya mendekati 2 KB, program akan macet secara acak saat stack menabrak data.` },
      { judul: 'Pakai tipe berukuran pasti',
        isi: `Ganti \`int\` dengan \`int16_t\` atau \`uint8_t\` dari \`stdint.h\`. Ukuran \`int\` berbeda antara laptop (4 byte) dan AVR (2 byte), jadi kode yang benar di laptop bisa meluap di chip.` },
      { judul: 'Ubah bit dengan operator bitwise',
        isi: `Gunakan \`|=\` untuk menyalakan, \`&= ~\` untuk mematikan, dan \`^=\` untuk membalik satu bit. Jangan memakai \`=\` biasa kecuali memang ingin menimpa seluruh register.` },
      { judul: 'Pindahkan data tetap ke flash',
        isi: `Tabel atau teks yang tidak pernah berubah disimpan di flash (di AVR dengan \`PROGMEM\`) supaya tidak menghabiskan SRAM.` }
    ],
    cek: [
      'Ada tabel anggaran SRAM beserta sisa untuk stack',
      'Tidak ada int atau long tanpa ukuran pasti di kode yang menyentuh perangkat keras',
      'Setiap perubahan register memakai operator bitwise, bukan penugasan biasa',
      'Data tetap berukuran besar diletakkan di flash'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — memori dan register',

  konsep: `
**Sistem tertanam dan mikrokontroler**

Sistem tertanam adalah komputer yang tertanam di dalam alat lain untuk menjalankan satu tugas khusus. Ciri-cirinya: sumber daya terbatas, harus andal berjalan bertahun-tahun, sering harus tepat waktu, dan biasanya tidak punya layar atau keyboard.

| Aspek | Mikroprosesor (laptop) | Mikrokontroler (ATmega328P) |
|---|---|---|
| Isi chip | hanya CPU dan cache | CPU, flash, SRAM, EEPROM, timer, ADC, port I/O |
| Kecepatan | GHz, banyak inti | 16 MHz, satu inti 8-bit |
| Memori kerja | gigabyte | 2 KB |
| Sistem operasi | Windows, Linux | biasanya tanpa OS, atau RTOS kecil |
| Daya | puluhan watt | miliwatt |

**Tiga jenis memori**

- **Flash** — menyimpan program dan data tetap. Tidak hilang saat listrik mati, tetapi lambat ditulis dan punya batas jumlah tulis.
- **SRAM** — variabel, stack, dan buffer. Cepat, tetapi hilang saat listrik mati. Inilah yang paling cepat habis.
- **EEPROM** — data kecil yang harus bertahan, misalnya pengaturan pengguna atau penghitung. Bisa ditulis per byte, tetapi umurnya terbatas (ATmega328P menjamin sekitar 100.000 kali tulis per sel).

ATmega328P memakai **arsitektur Harvard**: jalur program (flash) dan jalur data (SRAM) terpisah. Akibatnya, data di flash tidak bisa dibaca seperti variabel biasa dan perlu fungsi khusus seperti \`pgm_read_byte\`.

**Register dan memory-mapped I/O**

Periferal dikendalikan lewat **register**, yaitu alamat memori khusus yang tersambung langsung ke perangkat keras. Di AVR, \`DDRB\` mengatur arah pin (masukan atau keluaran), \`PORTB\` mengatur keluaran, dan \`PINB\` membaca masukan. Setiap bit mewakili satu pin.

Empat operasi bit yang wajib hafal:

- nyalakan: \`reg |= (1 << n)\`
- matikan: \`reg &= ~(1 << n)\`
- balik: \`reg ^= (1 << n)\`
- baca: \`(reg >> n) & 1\`

**Tipe data berukuran pasti**

Ukuran \`int\` di C tidak dijamin sama di semua mesin. Di laptop ukurannya 4 byte, di AVR 2 byte. Pakai \`uint8_t\`, \`int16_t\`, dan \`uint32_t\` agar perilaku luapan dan pemakaian memorinya sama di mana pun.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* Makro manipulasi bit yang lazim di firmware */
#define SET_BIT(r, b)    ((r) |=  (1u << (b)))
#define CLEAR_BIT(r, b)  ((r) &= ~(1u << (b)))
#define TOGGLE_BIT(r, b) ((r) ^=  (1u << (b)))
#define READ_BIT(r, b)   (((r) >> (b)) & 1u)

/* Di Arduino Uno, LED bawaan ada di pin 13 = PORTB bit 5 */
DDRB  |= (1 << 5);    /* pin 13 jadi keluaran        */
PORTB |= (1 << 5);    /* LED menyala, pin lain tetap  */
PORTB &= ~(1 << 5);   /* LED padam, pin lain tetap    */

/* Data tetap disimpan di flash, bukan SRAM */
const uint8_t TABEL[71][71] PROGMEM = { ... };
uint8_t v = pgm_read_byte(&TABEL[u][s]);`,
      penjelasan: `
Contoh kode mensimulasikan register \`PORTB\` dengan variabel 8-bit biasa.

**Bagian 1** menyalakan, membalik, dan mematikan bit satu per satu. Perhatikan nilai heksadesimalnya: setiap operasi hanya mengubah satu bit.

**Bagian 2** memperlihatkan kesalahan paling umum. Pompa dan buzzer sedang menyala (0x09), lalu \`PORTB = (1 << 5)\` dimaksudkan untuk menyalakan LED saja. Hasilnya 0x20: LED menyala, tetapi pompa dan buzzer ikut padam.

**Bagian 3** menunjukkan bahwa \`int\` di laptop berukuran 4 byte, sedangkan di AVR 2 byte. \`int16_t\` selalu 2 byte, dan 32767 + 1 meluap menjadi -32768.

**Bagian 4** adalah anggaran memori. 500 sampel \`float\` sudah memakan 97,7% SRAM, sehingga hampir tidak ada ruang untuk stack. Tabel 71 x 71 byte (5.041 byte) tidak muat di SRAM, tetapi hanya memakai 15,6% flash. Tabel itulah yang dipakai di topik terakhir.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
 * Register 8-bit & anggaran memori mikrokontroler
 * Disimulasikan di laptop: PORTB hanyalah variabel
 * uint8_t, tetapi operasinya sama persis dengan
 * yang ditulis untuk ATmega328P (Arduino Uno).
 * ============================================ */
#include <stdio.h>
#include <stdint.h>

static uint8_t PORTB = 0;          /* tiruan register */

#define SET_BIT(r, b)    ((r) |=  (uint8_t)(1u << (b)))
#define CLEAR_BIT(r, b)  ((r) &= (uint8_t)~(1u << (b)))
#define TOGGLE_BIT(r, b) ((r) ^=  (uint8_t)(1u << (b)))
#define READ_BIT(r, b)   (((r) >> (b)) & 1u)

static void biner(const char *ket, uint8_t v) {
    char s[9];
    for (int i = 7; i >= 0; i--) s[7 - i] = (char)('0' + ((v >> i) & 1));
    s[8] = '\0';
    printf("  %-28s %s (0x%02X)\n", ket, s, v);
}

int main(void) {
    printf("1) Mengubah satu bit tanpa mengganggu bit lain\n");
    SET_BIT(PORTB, 0);    biner("SET bit 0 (relai pompa)", PORTB);
    SET_BIT(PORTB, 3);    biner("SET bit 3 (buzzer)", PORTB);
    SET_BIT(PORTB, 5);    biner("SET bit 5 (LED)", PORTB);
    TOGGLE_BIT(PORTB, 5); biner("TOGGLE bit 5", PORTB);
    CLEAR_BIT(PORTB, 3);  biner("CLEAR bit 3", PORTB);
    printf("  baca bit 0 = %u, bit 3 = %u\n", READ_BIT(PORTB, 0),
           READ_BIT(PORTB, 3));

    printf("\n2) Kesalahan klasik: '=' alih-alih '|='\n");
    PORTB = 0x09;                 /* pompa & buzzer menyala */
    biner("sebelum", PORTB);
    PORTB = (uint8_t)(1u << 5);   /* niatnya hanya menyalakan LED */
    biner("PORTB = (1 << 5)", PORTB);
    printf("  -> pompa dan buzzer ikut padam tanpa disengaja\n");

    printf("\n3) Ukuran tipe: laptop vs AVR 8-bit\n");
    printf("  sizeof(int) di laptop ini  : %u byte\n", (unsigned)sizeof(int));
    printf("  int di avr-gcc             : 2 byte\n");
    printf("  int16_t di mana pun        : %u byte\n",
           (unsigned)sizeof(int16_t));
    int16_t hitung = 32767;
    hitung = (int16_t)(hitung + 1);
    printf("  int16_t 32767 + 1          : %d (meluap)\n", hitung);

    printf("\n4) Anggaran memori ATmega328P\n");
    const long flash = 32768, boot = 512, sram = 2048, eeprom = 1024;
    printf("  flash %ld B, bootloader %ld B, sisa %ld B\n",
           flash, boot, flash - boot);
    printf("  SRAM %ld B, EEPROM %ld B\n", sram, eeprom);
    struct { const char *nama; long byte; } pakai[] = {
        {"buffer serial (64 + 64)", 128},
        {"500 sampel int16_t", 500 * 2},
        {"500 sampel float", 500 * 4},
        {"tabel 71 x 71 uint8_t", 71 * 71},
    };
    for (int i = 0; i < 4; i++) {
        double persen = 100.0 * pakai[i].byte / sram;
        printf("  %-26s %5ld B = %5.1f%% SRAM %s\n", pakai[i].nama,
               pakai[i].byte, persen, persen > 100 ? "TIDAK MUAT" : "");
    }
    printf("  tabel yang sama di flash   : %.1f%% dari %ld B\n",
           100.0 * 71 * 71 / (flash - boot), flash - boot);

    printf("\n5) Pembanding: cache L3 Core i5-14450HX 20 MB\n");
    printf("  = %ld kali seluruh SRAM ATmega328P\n",
           20L * 1024 * 1024 / sram);
    return 0;
}`
  },

  output: `1) Mengubah satu bit tanpa mengganggu bit lain
  SET bit 0 (relai pompa)      00000001 (0x01)
  SET bit 3 (buzzer)           00001001 (0x09)
  SET bit 5 (LED)              00101001 (0x29)
  TOGGLE bit 5                 00001001 (0x09)
  CLEAR bit 3                  00000001 (0x01)
  baca bit 0 = 1, bit 3 = 0

2) Kesalahan klasik: '=' alih-alih '|='
  sebelum                      00001001 (0x09)
  PORTB = (1 << 5)             00100000 (0x20)
  -> pompa dan buzzer ikut padam tanpa disengaja

3) Ukuran tipe: laptop vs AVR 8-bit
  sizeof(int) di laptop ini  : 4 byte
  int di avr-gcc             : 2 byte
  int16_t di mana pun        : 2 byte
  int16_t 32767 + 1          : -32768 (meluap)

4) Anggaran memori ATmega328P
  flash 32768 B, bootloader 512 B, sisa 32256 B
  SRAM 2048 B, EEPROM 1024 B
  buffer serial (64 + 64)      128 B =   6.2% SRAM
  500 sampel int16_t          1000 B =  48.8% SRAM
  500 sampel float            2000 B =  97.7% SRAM
  tabel 71 x 71 uint8_t       5041 B = 246.1% SRAM TIDAK MUAT
  tabel yang sama di flash   : 15.6% dari 32256 B

5) Pembanding: cache L3 Core i5-14450HX 20 MB
  = 10240 kali seluruh SRAM ATmega328P`,

  proyek: [
    {
      nama: 'Tugas kelompok Orkom: membandingkan prosesor Intel Core i5',
      isi: `Tugas ini membandingkan tiga Core i5: 14450HX (10 inti, turbo 4,8 GHz, cache 20 MB), 13500H (12 inti, 4,7 GHz, 18 MB), dan 6300U (2 inti, 3,0 GHz, 3 MB). Tugas itu juga menjelaskan arti akhiran huruf: HX dan H untuk performa tertinggi, U untuk daya yang efisien, Y untuk daya sangat rendah.

Kalau perbandingan yang sama dibuat untuk mikrokontroler, ukurannya berubah total. Cache L3 14450HX saja 20 MB, atau **10.240 kali** seluruh SRAM ATmega328P. Yang dibandingkan saat memilih mikrokontroler adalah:

- **Ukuran flash dan SRAM** dalam kilobyte, karena itulah batas programmu
- **Periferal**: jumlah pin, kanal ADC, timer, UART, I2C, SPI
- **Arus saat aktif dan saat tidur**, karena banyak alat berjalan dari baterai
- **Harga per buah**, karena chip yang sama dibeli ribuan kali

Akhiran U dan Y di tugas itu sebenarnya sudah menyentuh pertimbangan ini: ada kalanya hemat daya lebih penting daripada performa.`
    },
    {
      nama: 'Router MikroTik di praktikum Jaringan Komputer',
      isi: `Router MikroTik yang dikonfigurasi di praktikum Jarkom adalah contoh sistem tertanam yang sudah kamu pakai. Di dalamnya ada prosesor kecil, memori terbatas, dan firmware RouterOS yang hanya punya satu tugas, yaitu meneruskan dan menyaring paket.

Konfigurasi yang kamu ketik, misalnya alamat IP dan aturan firewall, disimpan di memori yang **tidak hilang saat listrik mati**. Prinsipnya sama dengan EEPROM pada mikrokontroler. Perbedaannya hanya skala. Router menjalankan sistem operasi berbasis Linux, sedangkan Arduino Uno biasanya menjalankan satu program tanpa sistem operasi sama sekali.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis PORTB = nilai untuk mengubah satu pin.',
      kenapa: 'Penugasan biasa menimpa kedelapan bit sekaligus, sehingga pin lain yang sedang menyala ikut padam.',
      benar: 'Pakai |= untuk menyalakan dan &= ~ untuk mematikan bit tertentu.'
    },
    {
      salah: 'Memakai int dan menganggap ukurannya 4 byte.',
      kenapa: 'Di AVR, int berukuran 2 byte dan meluap di 32767. Kode yang benar di laptop bisa salah di chip.',
      benar: 'Pakai tipe berukuran pasti dari stdint.h seperti int16_t dan uint32_t.'
    },
    {
      salah: 'Menaruh tabel besar dan teks tetap sebagai variabel biasa.',
      kenapa: 'Di AVR, variabel global dengan nilai awal disalin ke SRAM saat chip menyala. Tabel 5 KB tidak akan muat di SRAM 2 KB.',
      benar: 'Simpan data tetap di flash dengan PROGMEM dan baca dengan pgm_read_byte.'
    },
    {
      salah: 'Mengisi SRAM sampai hampir penuh.',
      kenapa: 'Stack tumbuh dari ujung lain SRAM. Saat bertabrakan dengan data, program rusak secara acak tanpa pesan galat.',
      benar: 'Sisakan ruang untuk stack, hindari rekursi dan array lokal besar, serta pantau sisa SRAM.'
    },
    {
      salah: 'Menulis ke EEPROM di setiap putaran loop.',
      kenapa: 'Setiap sel EEPROM hanya dijamin tahan sekitar 100.000 kali tulis. Loop yang menulis 10 kali per detik menghabiskannya dalam beberapa jam.',
      benar: 'Tulis hanya saat nilainya berubah, atau kumpulkan dulu dan tulis sesekali.'
    }
  ],

  analogi: `Bayangkan **kos-kosan kecil** dibandingkan **hotel besar**.

Hotel besar (laptop) punya ratusan kamar dan gudang luas. Tamu bisa membawa koper sebanyak apa pun. Kos kecil (mikrokontroler) hanya punya beberapa kamar, jadi pemiliknya harus mencatat dengan teliti siapa menempati kamar mana. Satu tamu yang membawa barang terlalu banyak (array besar) membuat penghuni lain tidak kebagian tempat.

**Papan saklar** di dinding kos adalah register. Setiap saklar menyalakan lampu satu kamar. Kalau kamu ingin menyalakan lampu kamar 5, kamu menekan saklar nomor 5 saja. Kamu tidak mencabut seluruh papan lalu memasang papan baru dengan hanya saklar 5 yang menyala. Itulah beda \`|=\` dengan \`=\`.`,

  latihan: [
    'Tulis makro untuk menyalakan bit 2 dan bit 4 sekaligus dalam satu pernyataan.',
    'Hitung anggaran SRAM untuk program yang menyimpan 200 sampel suhu int16_t, buffer serial 64 byte, dan 10 variabel uint32_t.',
    'Kenapa 32767 + 1 menghasilkan -32768 pada int16_t? Jelaskan dengan representasi biner.',
    'Cari lembar data ESP32 dan bandingkan ukuran SRAM serta kecepatannya dengan ATmega328P.',
    'Sebutkan tiga data di sebuah termostat yang cocok disimpan di EEPROM, dan jelaskan kenapa.'
  ],
  kunci: [
    {
      petunjuk: `Satukan dua topeng dengan \`|\` dulu, baru nyalakan sekaligus dengan \`|=\`.`,
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>

#define TOPENG_2_4        ((uint8_t)((1u << 2) | (1u << 4)))
#define NYALAKAN_2_4(r)   ((r) |= TOPENG_2_4)

int main(void) {
    uint8_t PORTB = 0x01;                  /* pompa di bit 0 sedang menyala */
    NYALAKAN_2_4(PORTB);
    printf("topeng 0x%02X, PORTB 0x%02X, pompa tetap menyala: %s\\n", TOPENG_2_4, PORTB, PORTB & 1u ? "ya" : "tidak");
    PORTB &= (uint8_t)~TOPENG_2_4;
    printf("dimatikan lagi: 0x%02X\\n", PORTB);
    return 0;
}`,
      keluaran: `topeng 0x14, PORTB 0x15, pompa tetap menyala: ya
dimatikan lagi: 0x01`,
      catatan: `**Kenapa satu pernyataan lebih baik daripada dua:** kedua pin berubah **bersamaan**. Dengan dua pernyataan ada jeda sangat singkat ketika baru satu yang menyala. Untuk dua LED itu tidak terlihat. Untuk dua transistor penggerak motor, jeda itu bisa berarti hubung singkat.

Tanda kurung di sekeliling \`r\` dan seluruh makronya bukan hiasan. Tanpa itu, makro di dalam ungkapan yang lebih panjang bisa dibaca dengan urutan yang salah.`
    },
    {
      petunjuk: 'Kalikan banyaknya dengan ukuran setiap tipe. Jangan lupa bagian yang tidak kamu tulis sendiri.',
      jawab: `| Bagian | Ukuran |
|---|---|
| 200 × \`int16_t\` | 400 byte |
| buffer serial | 64 byte |
| 10 × \`uint32_t\` | 40 byte |
| **Jumlah** | **504 byte** |

Dari 2.048 byte, itu 25%. Terlihat longgar.

**Yang belum dihitung:**

- **Stack**: setiap pemanggilan fungsi dan setiap interupsi memakainya. Sisakan minimal 500 byte
- **Pustaka**: \`Serial\` di Arduino punya dua buffer sendiri, dan pustaka layar bisa memakai 1.024 byte untuk satu layar penuh
- **Teks**: \`Serial.println("Suhu: ")\` menyalin teksnya ke SRAM, kecuali ditulis \`F("Suhu: ")\`

**Kalau layarnya ikut dipasang,** sisanya tinggal sekitar 500 byte. Saat stack dan data bertemu, tidak ada pesan kesalahan. Variabelnya berubah sendiri, atau alatnya menyala ulang.`
    },
    {
      petunjuk: 'Tulis 32767 sebagai 16 bit, lalu tambah satu. Bit paling kiri berarti apa?',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>

static void biner(int32_t v) { for (int i = 15; i >= 0; i--) { putchar('0' + ((v >> i) & 1)); if (i % 4 == 0 && i) putchar(' '); } }

int main(void) {
    int16_t a = 32767;
    int16_t b = (int16_t)(a + 1);
    biner(a); printf("  =  %d\\n", a);
    biner(b); printf("  = %d\\n", b);
    uint16_t c = 32767; c++;
    biner(c); printf("  =  %u  (kalau uint16_t)\\n", c);
    int16_t kiri = 32000; int16_t kanan = 1000;
    printf("rata-rata (32000 + 1000) / 2 di int16_t: %d\\n", (int16_t)(kiri + kanan) / 2);
    printf("cara yang aman                          : %d\\n", kiri + (kanan - kiri) / 2);
    return 0;
}`,
      keluaran: `0111 1111 1111 1111  =  32767
1000 0000 0000 0000  = -32768
1000 0000 0000 0000  =  32768  (kalau uint16_t)
rata-rata (32000 + 1000) / 2 di int16_t: -16268
cara yang aman                          : 16500`,
      catatan: `Menambah satu mengubah semua angka 1 menjadi 0, dan menyalakan **bit paling kiri**. Dalam komplemen dua, bit itu bernilai −32.768, bukan +32.768.

**Susunan bitnya sama persis** dengan 32.768 pada \`uint16_t\`. Yang berbeda hanya cara membacanya.

**Kapan ini menggigit di alat sungguhan:** menjumlahkan 40 bacaan ADC untuk dirata-ratakan. 40 × 1.023 = 40.920, dan sudah meluap di \`int\` milik AVR. Pakai \`uint32_t\` untuk penjumlahnya.`
    },
    {
      petunjuk: 'Cari di lembar data: kecepatan, inti, SRAM, flash, dan tegangan pin.',
      jawab: `| | ATmega328P | ESP32 (generasi pertama) |
|---|---|---|
| Inti | 1 inti, 8-bit | 2 inti, 32-bit |
| Kecepatan | 16 MHz (di Arduino Uno) | sampai 240 MHz |
| SRAM | 2 KB | 520 KB |
| Flash | 32 KB | di luar chip, lazimnya 4 MB |
| Jaringan | tidak ada | Wi-Fi dan Bluetooth |
| Tegangan pin | 5 V | **3,3 V** |

SRAM-nya 260 kali lebih besar.

**Baris terakhir yang merusak alat.** Sensor 5 V yang dipasang langsung ke pin ESP32 bisa membakarnya.

**Kapan ATmega tetap lebih baik:** alat yang hanya membaca tombol dan menyalakan relai, harus bertahan berbulan-bulan dengan baterai, dan waktunya harus benar-benar pasti. Wi-Fi yang aktif memakai arus lebih dari 100 miliampere.

ESP32 punya banyak varian (S3, C3, C6) dengan angka berbeda. Cocokkan dengan lembar data chip yang benar-benar kamu pegang.`
    },
    {
      petunjuk: 'Data apa yang harus tetap ada setelah listrik mati, dan jarang berubah?',
      jawab: `1. **Suhu yang diinginkan pengguna.** Setelah listrik padam, pemilik rumah tidak ingin menyetelnya lagi
2. **Kalibrasi sensor.** Ditulis sekali saat pabrik atau pemasangan
3. **Jam kerja kompresor.** Dipakai untuk mengingatkan perawatan

**Yang tidak cocok:** suhu yang dibaca setiap detik. EEPROM dijamin sekitar 100.000 kali tulis per sel. Sekali per detik, itu habis dalam **28 jam**.

**Untuk nomor 3,** jangan ditulis setiap menit. Tulis setiap jam: 100.000 jam lebih dari 11 tahun.

**Dua kebiasaan baik:**

- Tulis hanya kalau nilainya berubah. Di Arduino, \`EEPROM.update()\` sudah melakukannya
- Simpan juga satu byte penanda dan checksum. EEPROM yang baru berisi 0xFF, dan suhu 255 derajat bukan nilai awal yang baik`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-platform',
  judul: 'Memilih Mikrokontroler: AVR, ARM Cortex-M & ESP32',
  kategori: 'tertanam',
  tag: ['AVR', 'ARM Cortex-M', 'ESP32', 'RISC-V', 'peta alamat', 'dekode alamat', 'NVIC', 'HAL'],
  ringkas: 'Papan yang paling cepat bukan yang paling tepat. Mulai dari baterai, tegangan, dan jumlah pin, baru gigahertz.',

  fungsi: `**Memilih chip yang cocok sejak awal, karena menggantinya di tengah jalan berarti menggambar ulang papan dan menulis ulang program.**

Terpakai di:

- **Tugas akhir** dan lomba: papan mana yang dibeli?
- **Produk** yang harus hidup bertahun-tahun dari baterai
- **Membaca lembar data** tanpa tersesat di 1.000 halaman
- **Memindahkan** program dari satu chip ke chip lain`,

  feynman: {
    inti: `Kamu butuh kendaraan. Seseorang menjawab "truk, karena tenaganya paling besar". Padahal kamu hanya mau membeli telur di ujung gang.

Mikrokontroler juga begitu. **AVR** (Arduino Uno) adalah sepeda: sederhana, mudah diperbaiki, bisa kamu bongkar sampai bautnya. **ARM Cortex-M** adalah motor: ratusan merek, irit, kencang, dan aturan lalu lintasnya sama di semua merek. **ESP32** adalah mobil dengan radio di dalamnya: bisa ke mana saja lewat Wi-Fi, tetapi haus bensin.

Lalu bagaimana prosesor bicara dengan alat di sekelilingnya? Semua punya **alamat rumah**. Menulis angka ke alamat 0x4001080C sama saja dengan menyalakan lampu, karena yang tinggal di alamat itu bukan memori, melainkan pin. Tukang posnya disebut dekoder alamat.`,
    istilah: [
      { awam: 'prosesor yang menghitung 8 bit sekali jalan', teknis: 'arsitektur 8-bit' },
      { awam: 'alat yang dipakai seperti memori', teknis: 'memory-mapped I/O' },
      { awam: 'yang menentukan siapa pemilik sebuah alamat', teknis: 'dekoder alamat' },
      { awam: 'pengatur giliran interupsi di ARM', teknis: 'NVIC' },
      { awam: 'lapisan yang menyembunyikan perbedaan chip', teknis: 'HAL' }
    ],
    uji: [
      'Kenapa menambah dua angka 32 bit di chip 8-bit butuh empat langkah?',
      'Kenapa papan Arduino yang chipnya sudah tidur tetap menghabiskan baterai?',
      'Apa yang terjadi kalau program membaca alamat yang tidak ada pemiliknya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menuliskan syarat sebuah alat, menyaring papan yang tersedia, dan menghitung umur baterainya sebelum membeli.',
    alat: ['Lembar data dua atau tiga chip', 'Multimeter', 'Kertas', 'gcc'],
    langkah: [
      { judul: 'Tulis syarat mutlaknya', isi: 'Tegangan, jumlah pin, komunikasi, umur baterai. Yang tidak memenuhi langsung dicoret.' },
      { judul: 'Hitung memorinya', isi: 'Buffer terbesar, ditambah pustaka jaringan, dikali dua.' },
      { judul: 'Hitung waktunya', isi: 'Berapa siklus yang tersedia di antara dua cuplikan?' },
      { judul: 'Ukur arus tidurnya', isi: 'Di papannya, bukan di lembar data.' },
      { judul: 'Pasang satu LED', isi: 'Dengan register langsung, sekali saja, supaya tahu yang disembunyikan pustakanya.' }
    ],
    cek: [
      'Semua sambungan 5 V dan 3,3 V sudah diperiksa',
      'Sisa flash dan RAM minimal seperempat',
      'Chipnya masih dijual lima tahun lagi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: struktur yang menempel di atas perangkat keras',

  konsep: `
**Tiga keluarga**

| | AVR (ATmega328P) | ARM Cortex-M (M0 sampai M7) | ESP32 |
|---|---|---|---|
| Lebar data | 8 bit | 32 bit | 32 bit |
| Kecepatan | 16 MHz | 48–600 MHz | 160–240 MHz, sampai dua inti |
| RAM | 2 KB | 8 KB sampai 1 MB | 400–520 KB |
| Tegangan pin | 5 V | 3,3 V (sebagian pin tahan 5 V) | 3,3 V, tidak tahan 5 V |
| Pecahan (*float*) | perangkat lunak | perangkat keras di M4F ke atas | perangkat keras (tidak di C3) |
| Tidur dalam | sekitar 0,1–5 µA | 1–5 µA | sekitar 10 µA |
| Radio | tidak ada | sebagian | Wi-Fi dan Bluetooth |

ESP32 yang lama memakai inti Xtensa. Yang baru, seperti ESP32-C3, memakai **RISC-V**, arsitektur yang boleh dipakai siapa saja tanpa membayar lisensi.

**Harvard dan peta tunggal**

- AVR memisahkan jalan program dan jalan data. Teks tetap di flash harus dibaca dengan cara khusus (\`PROGMEM\`)
- Cortex-M memakai **satu peta alamat** 4 GB: program, RAM, dan alat tambahan semuanya punya alamat di ruang yang sama

**Dekode alamat**: garis alamat teratas memilih chip, garis sisanya memilih sel di dalamnya. Kalau sebagian garis tidak diperiksa (*partial decoding*), rangkaiannya lebih murah, tetapi satu sel muncul di **banyak alamat**.

**Interupsi**

| | AVR | Cortex-M (NVIC) |
|---|---|---|
| Prioritas | tetap, menurut nomor | bisa diatur |
| Bersarang | tidak, kecuali dipaksa | ya |
| Menyimpan register | kompiler menuliskannya | perangkat keras |
| Waktu masuk | minimal 4 siklus + menyimpan | 12–16 siklus, sudah termasuk |

**HAL dan register**: pustaka seperti Arduino atau HAL pabrik mempercepat mulai. Register langsung dipakai di jalur yang sempit waktunya. Kebanyakan produk memakai keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`typedef struct {
    volatile uint32_t CRL, CRH;      /* 0x00, 0x04: pengaturan pin   */
    volatile uint32_t IDR, ODR;      /* 0x08, 0x0C: masukan, keluaran */
    volatile uint32_t BSRR;          /* 0x10: setengah nyala, setengah mati */
} Gpio;
#define GPIOA ((Gpio *)0x40010800u)

void nyala(int p) { GPIOA->BSRR = 1u << p; }
void mati(int p)  { GPIOA->BSRR = 1u << (p + 16); }`,
      penjelasan: `
Tidak ada memori yang dipesan di sini. \`Gpio\` hanyalah **cetakan**, dan makro terakhir menempelkannya di alamat yang tertulis di lembar data. Anggota keempat otomatis jatuh di 0x4001080C, tempat register keluaran berada.

\`volatile\` melarang kompiler menganggap dua tulisan berturut-turut sebagai pekerjaan sia-sia.

\`BSRR\` adalah hadiah dari perancang chipnya. Menyalakan satu pin dengan \`ODR |= ...\` sebenarnya tiga langkah: baca, ubah, tulis. Interupsi di tengahnya bisa menghapus perubahan pin lain. Menulis ke \`BSRR\` hanya **satu** langkah: bit 0–15 menyalakan, bit 16–31 mematikan, dan angka nol tidak mengubah apa pun.
`
    }
  ],

  kode: {
    c: String.raw`/* 32 bit di chip 8 bit, siapa pemilik alamat ini, dekode sebagian, umur baterai, dan menyaring papan */
#include <stdio.h>
#include <stdint.h>
#include <stddef.h>

static int potong;
static uint32_t kali32(uint32_t a, uint32_t b) {              /* cara chip 8 bit mengalikan 32 bit */
    uint32_t h = 0; potong = 0;
    for (int i = 0; i < 4; i++)
        for (int j = 0; i + j < 4; j++) {
            uint32_t p = (uint32_t)((a >> (8 * i)) & 0xFF) * ((b >> (8 * j)) & 0xFF);
            h += p << (8 * (i + j)); potong++;
        }
    return h;
}

typedef struct { uint32_t awal, akhir; const char *nama; } Wilayah;
static const Wilayah PETA[] = {                                /* sebagian peta STM32F103 */
    {0x08000000u, 0x0801FFFFu, "flash: program"}, {0x20000000u, 0x20004FFFu, "SRAM: variabel"},
    {0x40010800u, 0x40010BFFu, "GPIOA"}, {0x40012400u, 0x400127FFu, "ADC1"}, {0xE000E100u, 0xE000E4EFu, "NVIC"}};
static const char *pemilik(uint32_t a) {
    for (size_t i = 0; i < sizeof PETA / sizeof *PETA; i++) if (a >= PETA[i].awal && a <= PETA[i].akhir) return PETA[i].nama;
    return "tidak ada -> hard fault";
}
typedef struct { volatile uint32_t CRL, CRH, IDR, ODR, BSRR; } Gpio;

typedef struct { const char *nama; int bit, ram_kb, ksps, wifi, volt5, harga; } Papan;
static const Papan PAPAN[] = {                                 /* harga contoh, ribu rupiah */
    {"Pro Mini (AVR)", 8, 2, 15, 0, 1, 45}, {"Uno (AVR)", 8, 2, 15, 0, 1, 80}, {"Blue Pill (Cortex-M3)", 32, 20, 1000, 0, 0, 50},
    {"Pico (Cortex-M0+)", 32, 264, 500, 0, 0, 75}, {"ESP32-C3 (RISC-V)", 32, 400, 80, 1, 0, 55}, {"ESP32 (Xtensa)", 32, 520, 80, 1, 0, 80}};
static void saring(const char *untuk, int ram, int ksps, int wifi, int volt5) {
    const Papan *b = NULL; int lolos = 0;
    for (size_t i = 0; i < sizeof PAPAN / sizeof *PAPAN; i++) {
        const Papan *p = &PAPAN[i];
        if (p->ram_kb < ram || p->ksps < ksps || p->wifi < wifi || p->volt5 < volt5) continue;
        lolos++; if (!b || p->harga < b->harga) b = p;
    }
    printf("   %-38s lolos %d dari 6, termurah: %s\n", untuk, lolos, b ? b->nama : "tidak ada");
}

int main(void) {
    uint32_t a = 123456u, b = 7890u;
    printf("1) 123456 x 7890 = %lu", (unsigned long)kali32(a, b));
    printf(" -> chip 8 bit butuh %d perkalian kecil, Cortex-M3 satu instruksi (hasil sama: %s)\n", potong, kali32(a, b) == a * b ? "ya" : "tidak");

    printf("\n2) Siapa yang tinggal di alamat ini?\n");
    uint32_t A[] = {0x20000010u, 0x4001080Cu, 0x4001244Cu, 0x20005000u};
    for (int i = 0; i < 4; i++) printf("   0x%08lX  %s\n", (unsigned long)A[i], pemilik(A[i]));
    printf("   ODR berada di 0x%08lX (dasar + %u)\n", (unsigned long)(0x40010800u + offsetof(Gpio, ODR)), (unsigned)offsetof(Gpio, ODR));

    printf("\n3) Memori 8 KB di bus 16 bit, tiga garis teratas tidak diperiksa. Sel 0x0123 juga muncul di:\n  ");
    for (uint32_t x = 0; x < 0x10000u; x++) if ((x & 0x1FFFu) == 0x0123u && x != 0x0123u) printf(" 0x%04lX", (unsigned long)x);

    printf("\n\n4) Baterai 2.000 mAh (terpakai 80%%), bangun 10 menit sekali\n");
    struct { const char *n; double tidur, aktif, dtk; } T[] = {{"papan Uno, chipnya tidur", 35, 45, 0.1}, {"chip AVR saja, radio hemat", 0.005, 22, 0.1},
        {"papan ESP32 biasa, tidur dalam", 8, 120, 2}, {"modul ESP32 tanpa papan, tidur dalam", 0.012, 120, 2}};
    for (int i = 0; i < 4; i++) {
        double r = (T[i].tidur * (600 - T[i].dtk) + T[i].aktif * T[i].dtk) / 600;
        printf("   %-38s rata-rata %7.3f mA -> %6.0f hari\n", T[i].n, r, 1600 / r / 24);
    }

    printf("\n5) Menyaring papan\n");
    saring("termometer yang mengirim ke Wi-Fi", 40, 1, 1, 0); saring("penganalisis suara (44 ksps, FFT)", 16, 44, 0, 0);
    saring("sakelar untuk rangkaian 5 V", 1, 1, 0, 1); saring("suara, Wi-Fi, dan pin 5 V", 16, 44, 1, 1);
    return 0;
}`
  },

  output: `1) 123456 x 7890 = 974067840 -> chip 8 bit butuh 10 perkalian kecil, Cortex-M3 satu instruksi (hasil sama: ya)

2) Siapa yang tinggal di alamat ini?
   0x20000010  SRAM: variabel
   0x4001080C  GPIOA
   0x4001244C  ADC1
   0x20005000  tidak ada -> hard fault
   ODR berada di 0x4001080C (dasar + 12)

3) Memori 8 KB di bus 16 bit, tiga garis teratas tidak diperiksa. Sel 0x0123 juga muncul di:
   0x2123 0x4123 0x6123 0x8123 0xA123 0xC123 0xE123

4) Baterai 2.000 mAh (terpakai 80%), bangun 10 menit sekali
   papan Uno, chipnya tidur               rata-rata  35.002 mA ->      2 hari
   chip AVR saja, radio hemat             rata-rata   0.009 mA ->   7693 hari
   papan ESP32 biasa, tidur dalam         rata-rata   8.373 mA ->      8 hari
   modul ESP32 tanpa papan, tidur dalam   rata-rata   0.412 mA ->    162 hari

5) Menyaring papan
   termometer yang mengirim ke Wi-Fi      lolos 2 dari 6, termurah: ESP32-C3 (RISC-V)
   penganalisis suara (44 ksps, FFT)      lolos 4 dari 6, termurah: Blue Pill (Cortex-M3)
   sakelar untuk rangkaian 5 V            lolos 2 dari 6, termurah: Pro Mini (AVR)
   suara, Wi-Fi, dan pin 5 V              lolos 0 dari 6, termurah: tidak ada`,

  proyek: [
    {
      nama: 'Papan dengan skor tertinggi yang tetap tidak dibeli (studi kasus lokasi hub, SPK)',
      isi: `Di mata kuliah SPK ada studi kasus pemilihan lokasi hub logistik dengan SAW. Sistemnya merekomendasikan Kota A, dan direksinya memilih Kota B, karena ada informasi yang tidak masuk ke hitungan.

Memilih mikrokontroler sering berakhir sama. Beri skor pada kecepatan, memori, dan harga, dan ESP32 akan menang hampir selalu. Lalu seseorang bertanya: "Sensornya 5 volt. Aman?" Satu pertanyaan itu menggugurkan pemenangnya, berapa pun skornya.

Pelajarannya: **syarat mutlak tidak boleh dijumlahkan dengan nilai**. Tegangan, umur baterai, dan "ada yang bisa memprogramnya" dipakai untuk mencoret lebih dulu, seperti fungsi \`saring\` di atas. Skor baru dihitung di antara yang selamat. Kalau dijumlahkan sejak awal, kecepatan 240 MHz bisa "menutupi" kenyataan bahwa alatnya akan mati dalam delapan hari.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih chip dari kecepatannya.', kenapa: 'Kebanyakan alat menunggu 99% waktunya.', benar: 'Mulai dari baterai, tegangan, dan pin.' },
    { salah: 'Menyambungkan keluaran sensor 5 V ke pin ESP32.', kenapa: 'Pinnya tidak dirancang untuk itu dan bisa rusak perlahan.', benar: 'Pembagi tegangan atau penggeser level.' },
    { salah: 'Menghitung umur baterai dari arus tidur di lembar data.', kenapa: 'Regulator, chip USB, dan LED papannya jauh lebih boros.', benar: 'Ukur papannya, atau pakai modulnya saja.' },
    { salah: `Memakai \`int\` untuk semua angka.`, kenapa: 'Ukurannya 16 bit di AVR dan 32 bit di ARM.', benar: `\`int16_t\`, \`uint32_t\`, dan sejenisnya.` }
  ],

  analogi: `Bayangkan **memilih tas**.

Ransel 60 liter muat untuk apa saja. Setelah sebulan dibawa ke kampus dengan isi satu buku, punggungmu tahu kenapa orang membeli tas kecil.

Mulailah dari yang harus dibawa setiap hari. Bukan dari gunung yang mungkin akan kamu daki.`,

  latihan: [
    'Alat mengambil cuplikan 8.000 kali per detik. Berapa siklus yang tersedia per cuplikan di AVR 16 MHz dan di ARM 72 MHz?',
    'Sebuah memori 32 KB dipasang di alamat 0x8000 pada bus 16 bit. Garis mana yang memilih chipnya, dan berapa rentang alamatnya?',
    'Papan memakai 8 mA saat tidur, chipnya 0,01 mA. Baterainya 2.500 mAh. Berapa hari masing-masing kalau hanya tidur?',
    'Tulis lapisan HAL kecil dalam C supaya program kedip yang sama bisa berjalan di dua "chip" yang cara menyalakan pinnya berbeda.',
    'Desa meminta alat peringatan banjir: tinggi air, sirene, tenaga surya, tanpa Wi-Fi, sinyal seluler lemah. Pilih arsitektur dan papannya, dan jelaskan yang kamu tolak.'
  ],
  kunci: [
    {
      petunjuk: 'Kecepatan dibagi jumlah cuplikan.',
      jawab: `AVR: 16.000.000/8.000 = **2.000 siklus**

ARM: 72.000.000/8.000 = **9.000 siklus**

Perbedaannya lebih besar daripada 4,5 kali, karena setiap hitungan 32 bit di AVR butuh beberapa instruksi.`
    },
    {
      petunjuk: '32 KB = 2¹⁵, jadi 15 garis untuk selnya.',
      jawab: `A0–A14 memilih sel. **A15** memilih chip.

Rentangnya **0x8000 sampai 0xFFFF**. Separuh ruang alamat, cukup satu garis dan tidak perlu gerbang tambahan.`
    },
    {
      petunjuk: 'Kapasitas dibagi arus, lalu dibagi 24.',
      jawab: `Papan: 2.500/8/24 = **13 hari**

Chip: 2.500/0,01/24 = **10.400 hari** (28 tahun). Baterainya akan habis sendiri jauh sebelum itu, jadi yang menentukan sekarang adalah baterainya, bukan chipnya.`
    },
    {
      petunjuk: 'Program utamanya hanya memanggil fungsi lewat struktur. Setiap chip mengisi strukturnya sendiri.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>

typedef struct { const char *nama; void (*siap)(int); void (*tulis)(int, int); int (*baca)(int); } Hal;

static uint8_t DDRB, PORTB;                                     /* chip pertama: baca, ubah, tulis */
static void a_siap(int p) { DDRB = (uint8_t)(DDRB | (1u << p)); }
static void a_tulis(int p, int v) { PORTB = (uint8_t)(v ? PORTB | (1u << p) : PORTB & ~(1u << p)); }
static int a_baca(int p) { return (PORTB >> p) & 1; }

static uint32_t CRL, ODR;                                       /* chip kedua: register nyala dan mati */
static void bsrr(uint32_t v) { ODR = (ODR | (v & 0xFFFFu)) & ~(v >> 16); }
static void b_siap(int p) { CRL = (CRL & ~(0xFu << (4 * p))) | (0x2u << (4 * p)); }
static void b_tulis(int p, int v) { bsrr(1u << (v ? p : p + 16)); }
static int b_baca(int p) { return (int)((ODR >> p) & 1u); }

static const Hal AVR = {"AVR", a_siap, a_tulis, a_baca}, ARM = {"Cortex-M", b_siap, b_tulis, b_baca};

static void kedip(const Hal *h, int pin, int kali) {            /* program yang sama untuk keduanya */
    h->siap(pin); h->tulis(3, 1);                               /* pin 3: pompa, tidak boleh ikut berubah */
    printf("%-9s", h->nama);
    for (int i = 0; i < kali; i++) { h->tulis(pin, i % 2 == 0); printf(" %d", h->baca(pin)); }
    printf("   pompa masih menyala: %s\\n", h->baca(3) ? "ya" : "TIDAK");
}
int main(void) {
    kedip(&AVR, 5, 6); kedip(&ARM, 5, 6);
    printf("DDRB 0x%02X, CRL 0x%08lX\\n", DDRB, (unsigned long)CRL);
    return 0;
}`,
      keluaran: `AVR       1 0 1 0 1 0   pompa masih menyala: ya
Cortex-M  1 0 1 0 1 0   pompa masih menyala: ya
DDRB 0x20, CRL 0x00200000`,
      catatan: `\`kedip\` tidak tahu chip apa yang dipakainya. Di laptop, kamu bahkan bisa memasang HAL ketiga yang hanya mencetak, sehingga logikanya bisa diuji tanpa papan.`
    },
    {
      petunjuk: 'Alat ini hampir selalu tidur, dan sekali bangun ia harus berhasil.',
      jawab: `**Yang dipilih: Cortex-M hemat daya dengan LoRa** (satu chip atau modul siap pakai). Satu alat di hulu, satu penerima dengan sirene di balai desa, jarak 2–5 km tanpa operator seluler.

**Alasannya**

- Arus tidur beberapa mikroampere, bangun setiap 5 menit, dan setiap 30 detik saat airnya naik
- Panel surya 2–3 watt cukup, dengan baterai LiFePO₄ yang tahan panas dan tahan dua minggu mendung
- LoRa mengirim pesan pendek dengan arus 30–100 mA selama kurang dari satu detik

**Yang ditolak**

- *ESP32*: Wi-Fi-nya tidak berguna di sini. Boleh dipakai di **balai desa**, yang punya listrik, untuk meneruskan ke internet kalau ada
- *Arduino Uno*: papannya memakai puluhan miliampere saat menganggur
- *Raspberry Pi*: watt, bukan miliwatt, dan kartu SD-nya rusak kalau listriknya turun naik

**Yang lebih penting daripada chipnya**

1. Penerima yang **tidak mendengar kabar 15 menit** harus berbunyi sebentar dengan nada berbeda. Diam bukan berarti aman
2. Dua cara mengukur: ultrasonik dari atas, dan pelampung sebagai cadangan
3. Tombol uji sirene setiap bulan, bersama warga`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-gpio',
  judul: 'GPIO, Debouncing, ADC & PWM',
  kategori: 'tertanam',
  tag: ['GPIO', 'pull-up', 'debouncing', 'ADC', 'resolusi', 'PWM', 'duty cycle', 'sensor'],
  ringkas: 'Mikrokontroler berbicara dengan dunia luar lewat pin: membaca tombol yang memantul, mengubah tegangan sensor menjadi angka, dan berpura-pura mengeluarkan tegangan setengah dengan menyalakan-mematikan pin sangat cepat.',

  fungsi: `**Menghubungkan program dengan dunia fisik: tombol, sensor, lampu, dan motor.**

Terpakai di:

- **Tombol dan saklar** — panel mesin cuci, keypad, tombol reset
- **Sensor analog** — suhu, cahaya, kelembapan tanah, potensiometer
- **Pengaturan daya** — kecerahan LED, kecepatan motor DC, posisi servo
- **Perangkat masukan apa pun** — termasuk keyboard laptop, yang di dalamnya juga memindai dan menyaring pantulan tombol

Sebagian besar bug sistem tertanam muncul di perbatasan ini, karena sinyal dari dunia nyata tidak pernah sebersih angka di program.`,

  feynman: {
    inti: `Pin mikrokontroler seperti **jendela** antara program dan dunia luar. Ada tiga cara memakainya.

**Digital**: pin hanya tahu 0 atau 1, seperti saklar lampu. Masalahnya, saklar logam **memantul** saat ditekan. Dalam beberapa milidetik ia tersambung-putus berkali-kali, dan program yang terlalu cepat mengira tombol ditekan tujuh kali. Solusinya **debouncing**: tunggu sampai sinyal tenang sebelum percaya.

**Analog ke digital (ADC)**: sensor suhu mengeluarkan tegangan, misalnya 0,273 volt. ADC mengukurnya seperti **penggaris dengan 1.024 garis**. Makin pendek penggarisnya (tegangan acuan kecil), makin rapat garisnya, dan makin teliti hasilnya.

**PWM**: mikrokontroler tidak bisa mengeluarkan 2,5 volt. Ia menyalakan dan mematikan pin ratusan kali per detik, separuh waktu nyala dan separuh mati. LED dan motor merasakannya sebagai **rata-rata**, yaitu setengah daya.`,
    istilah: [
      { awam: 'pin serbaguna nyala/mati', teknis: 'GPIO (General Purpose Input/Output)' },
      { awam: 'menunggu tombol tenang', teknis: 'debouncing' },
      { awam: 'penggaris pengubah tegangan jadi angka', teknis: 'ADC (Analog-to-Digital Converter)' },
      { awam: 'jarak antar garis penggaris', teknis: 'resolusi / LSB' },
      { awam: 'nyala-mati cepat agar terasa setengah', teknis: 'PWM, duty cycle' }
    ],
    uji: [
      'Kenapa tombol yang ditekan sekali bisa terbaca tujuh kali?',
      'Kenapa memakai tegangan acuan 1,1 V membuat bacaan sensor suhu lebih teliti, dan apa harganya?',
      'Bagaimana PWM bisa mengatur kecerahan LED padahal pin hanya bisa 0 V atau 5 V?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca tombol tanpa pantulan, menghitung resolusi ADC untuk sensor tertentu, dan memilih nilai PWM yang tepat.',
    alat: ['gcc untuk simulasi', 'Opsional: Arduino Uno, tombol, sensor suhu LM35, LED, resistor 220 ohm'],
    langkah: [
      { judul: 'Pasang tombol dengan pull-up',
        isi: `Hubungkan tombol antara pin dan GND, lalu aktifkan resistor pull-up internal (\`pinMode(pin, INPUT_PULLUP)\`). Pin terbaca 1 saat dilepas dan 0 saat ditekan. Tanpa pull-up, pin yang mengambang membaca nilai acak.` },
      { judul: 'Saring pantulan',
        isi: `Cuplik pin secara berkala, misalnya tiap 1 ms. Ubah keadaan tombol hanya kalau bacaan baru bertahan selama beberapa milidetik berturut-turut. Kebanyakan tombol tenang dalam kurang dari 10 ms, tetapi cek tombolmu sendiri.` },
      { judul: 'Hitung resolusi ADC',
        isi: `Satu langkah ADC = tegangan acuan / 1024. Bagi dengan kepekaan sensor untuk mendapatkan resolusi dalam satuan fisik. Pastikan juga rentang ukurmu tidak melewati tegangan acuan.` },
      { judul: 'Pilih tegangan acuan',
        isi: `Acuan 5 V memberi rentang lebar tetapi kasar. Acuan internal 1,1 V lebih teliti tetapi mentok di 1,1 V. Pilih berdasarkan rentang nilai yang benar-benar mungkin terjadi.` },
      { judul: 'Atur keluaran dengan PWM',
        isi: `Pakai \`analogWrite(pin, 0..255)\` pada pin yang mendukung PWM. Untuk motor, pasang transistor atau driver, karena pin mikrokontroler hanya kuat mengalirkan beberapa puluh miliampere.` }
    ],
    cek: [
      'Satu kali tekan terbaca tepat satu kali',
      'Resolusi ADC dalam satuan fisik sudah dihitung dan cukup untuk kebutuhan',
      'Nilai sensor di luar rentang ditangani (dipotong atau ditandai), bukan diabaikan',
      'Beban besar seperti motor tidak dihubungkan langsung ke pin'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari dunia fisik ke angka',

  konsep: `
**GPIO dan resistor pull-up**

Setiap pin bisa diatur sebagai masukan atau keluaran. Pin masukan yang tidak tersambung ke apa pun disebut **mengambang** dan membaca nilai acak dari derau di sekitarnya. Resistor pull-up menariknya ke 1 secara lemah. Saat tombol ditekan dan menghubungkan pin ke GND, bacaannya menjadi 0. Logikanya terbalik, jadi biasakan menulis \`ditekan = !digitalRead(pin)\`.

**Pantulan kontak (bounce)**

Saat dua keping logam bertemu, mereka memantul beberapa kali sebelum menempel. Pantulan juga terjadi saat dilepas. Mikrokontroler 16 MHz cukup cepat untuk melihat setiap pantulan sebagai tekanan terpisah.

Dua cara menyaringnya:

- **Perangkat keras** — kapasitor kecil dan resistor (filter RC), kadang ditambah Schmitt trigger
- **Perangkat lunak** — terima perubahan hanya jika stabil selama N milidetik. Harganya, tombol dikenali terlambat beberapa milidetik.

**ADC (Analog-to-Digital Converter)**

ADC ATmega328P berukuran 10 bit, artinya hasilnya 0 sampai 1023.

| Tegangan acuan | Satu langkah | Untuk LM35 (10 mV per derajat) | Batas atas |
|---|---|---|---|
| 5 V | 4,88 mV | 0,49 derajat | melebihi jangkauan sensor |
| 1,1 V internal | 1,07 mV | 0,11 derajat | 110 derajat |

Resolusi bukan akurasi. ADC 10 bit tetap bisa meleset karena derau, tegangan acuan yang tidak tepat, atau sensor itu sendiri. Membaca beberapa kali lalu merata-ratakan atau mengambil median membantu meredam derau.

**PWM (Pulse Width Modulation)**

Pin dinyalakan selama sebagian periode dan dimatikan selama sisanya. Perbandingan waktu nyala disebut **duty cycle**. Rata-rata tegangannya = duty cycle x 5 V. Frekuensinya cukup tinggi sehingga LED tampak redup, bukan berkedip, dan motor berputar lebih pelan, bukan tersendat.

Di Arduino Uno, \`analogWrite\` memakai nilai 8 bit (0 sampai 255). Frekuensinya berasal dari timer: 16 MHz dibagi prescaler 64 dibagi 256 langkah = 976,6 Hz untuk pin 5 dan 6, dan 490,2 Hz untuk pin lain yang memakai mode phase-correct.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* Debounce dengan penghitung, dipanggil tiap 1 ms */
#define STABIL_MS 5
static uint8_t keadaan = 0, hitung = 0;

void cek_tombol(void) {
    uint8_t baca = !(PIND & (1 << PD2));   /* pull-up: 0 = ditekan */
    if (baca == keadaan) { hitung = 0; return; }
    if (++hitung >= STABIL_MS) {
        keadaan = baca;
        hitung = 0;
        if (keadaan) tombol_ditekan();      /* sekali per tekan */
    }
}

/* ADC: dari angka mentah ke derajat Celsius */
uint16_t mentah = analogRead(A0);           /* 0..1023 */
float celsius = mentah * (1.1f / 1024) * 100;  /* acuan 1,1 V */`,
      penjelasan: `
Contoh kode mensimulasikan satu kali tekan tombol yang dicuplik setiap 1 ms. Ada 10 ms pantulan saat ditekan dan 11 ms saat dilepas.

**Bagian 1**: tanpa debounce, satu kali tekan terhitung **7 kali**. Dengan syarat stabil 2 ms, hasilnya masih 2 kali, karena salah satu pantulan saat dilepas bertahan 3 ms. Mulai 3 ms ke atas hasilnya tepat 1. Harganya terlihat di angka dalam kurung: tombol disentuh di ms ke-5, tetapi baru dikenali di ms ke-14 sampai ke-16.

**Bagian 2**: dengan acuan 5 V, satu langkah ADC = 0,49 derajat untuk sensor LM35. Suhu 27,3 derajat terbaca 26,86. Dengan acuan 1,1 V, langkahnya 0,11 derajat dan bacaannya 27,29. Harganya, suhu di atas 110 derajat tidak bisa diukur.

**Bagian 3**: nilai \`analogWrite\` 128 berarti duty cycle 50,2% dan rata-rata 2,51 V. Frekuensi 976,6 Hz dan 490,2 Hz dihitung langsung dari 16 MHz dan prescaler timer.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
 * Debouncing, ADC, dan PWM
 * Sinyal tombol, tegangan sensor, dan timer
 * disimulasikan; angka perangkatnya mengikuti
 * Arduino Uno (ATmega328P, 16 MHz, ADC 10-bit).
 * ============================================ */
#include <stdio.h>
#include <stdint.h>

/* Satu kali tekan + satu kali lepas, dicuplik tiap 1 ms.
 * Kontak logam memantul beberapa milidetik di kedua ujung.
 * 1 = ditekan (setelah dibalik dari pull-up). */
static const char *SINYAL =
    "00000"            /* diam           */
    "1010110111"       /* pantulan tekan */
    "11111111111111111111111111111111111111111111"
    "01001110100"      /* pantulan lepas */
    "000000000000000000";

static int tekan_mentah(void) {
    int n = 0;
    for (int i = 1; SINYAL[i]; i++)
        if (SINYAL[i] == '1' && SINYAL[i - 1] == '0') n++;
    return n;
}

static int pertama_ms;              /* kapan tekan pertama dikenali */

static int tekan_debounce(int stabil_ms) {
    int keadaan = 0, hitung = 0, n = 0;
    pertama_ms = -1;
    for (int i = 0; SINYAL[i]; i++) {
        int baca = SINYAL[i] - '0';
        if (baca == keadaan) { hitung = 0; continue; }
        if (++hitung >= stabil_ms) {   /* beda terus selama N ms */
            keadaan = baca;
            hitung = 0;
            if (keadaan == 1 && ++n == 1) pertama_ms = i;
        }
    }
    return n;
}

int main(void) {
    printf("1) Tombol ditekan SEKALI, dicuplik tiap 1 ms\n");
    printf("  tanpa debounce             : %d kali tekan\n",
           tekan_mentah());
    for (int n = 2; n <= 5; n++) {
        int k = tekan_debounce(n);
        printf("  debounce stabil %d ms       : %d kali tekan"
               " (dikenali ms ke-%d)\n", n, k, pertama_ms);
    }
    printf("  sentuhan pertama terjadi di ms ke-5\n");

    printf("\n2) ADC 10-bit (0..1023)\n");
    double vref[] = {5.0, 1.1};
    for (int r = 0; r < 2; r++) {
        double lsb = vref[r] / 1024.0;
        printf("  Vref %.1f V: 1 langkah = %.2f mV = %.2f C (LM35)\n",
               vref[r], lsb * 1000, lsb * 1000 / 10.0);
    }
    double suhu[] = {27.3, 31.8, 45.0};
    for (int i = 0; i < 3; i++) {
        double v = suhu[i] * 0.010;                 /* 10 mV/C */
        int a5 = (int)(v / 5.0 * 1024);
        int a1 = (int)(v / 1.1 * 1024);
        printf("  %.1f C -> Vref5: %3d -> %.2f C | Vref1.1: %3d"
               " -> %.2f C\n", suhu[i], a5, a5 * 5.0 / 1024 * 100,
               a1, a1 * 1.1 / 1024 * 100);
    }
    printf("  batas Vref 1.1 V: %.0f C ke atas terbaca mentok 1023\n",
           1.1 / 0.010);

    printf("\n3) PWM 8-bit: rata-rata tegangan dari 5 V\n");
    int duty[] = {0, 64, 128, 191, 255};
    for (int i = 0; i < 5; i++)
        printf("  analogWrite(%3d) -> duty %5.1f%% -> rata-rata %.2f V\n",
               duty[i], duty[i] / 255.0 * 100, duty[i] / 255.0 * 5);
    printf("  frekuensi fast PWM   16 MHz / 64 / 256 = %.1f Hz\n",
           16e6 / 64 / 256);
    printf("  frekuensi phase-corr 16 MHz / 64 / 510 = %.1f Hz\n",
           16e6 / 64 / 510);
    return 0;
}`
  },

  output: `1) Tombol ditekan SEKALI, dicuplik tiap 1 ms
  tanpa debounce             : 7 kali tekan
  debounce stabil 2 ms       : 2 kali tekan (dikenali ms ke-10)
  debounce stabil 3 ms       : 1 kali tekan (dikenali ms ke-14)
  debounce stabil 4 ms       : 1 kali tekan (dikenali ms ke-15)
  debounce stabil 5 ms       : 1 kali tekan (dikenali ms ke-16)
  sentuhan pertama terjadi di ms ke-5

2) ADC 10-bit (0..1023)
  Vref 5.0 V: 1 langkah = 4.88 mV = 0.49 C (LM35)
  Vref 1.1 V: 1 langkah = 1.07 mV = 0.11 C (LM35)
  27.3 C -> Vref5:  55 -> 26.86 C | Vref1.1: 254 -> 27.29 C
  31.8 C -> Vref5:  65 -> 31.74 C | Vref1.1: 296 -> 31.80 C
  45.0 C -> Vref5:  92 -> 44.92 C | Vref1.1: 418 -> 44.90 C
  batas Vref 1.1 V: 110 C ke atas terbaca mentok 1023

3) PWM 8-bit: rata-rata tegangan dari 5 V
  analogWrite(  0) -> duty   0.0% -> rata-rata 0.00 V
  analogWrite( 64) -> duty  25.1% -> rata-rata 1.25 V
  analogWrite(128) -> duty  50.2% -> rata-rata 2.51 V
  analogWrite(191) -> duty  74.9% -> rata-rata 3.75 V
  analogWrite(255) -> duty 100.0% -> rata-rata 5.00 V
  frekuensi fast PWM   16 MHz / 64 / 256 = 976.6 Hz
  frekuensi phase-corr 16 MHz / 64 / 510 = 490.2 Hz`,

  proyek: [
    {
      nama: 'Lampu lalu lintas adaptif dengan fuzzy Mamdani (proyek Logika Fuzzy)',
      isi: `Kontroler di proyek ini menerima jumlah kendaraan 0 sampai 70 dari jalur utama dan jalur simpang, lalu menentukan lama lampu hijau. Di program aslinya, angka itu **diketik pengguna**, dan fungsi \`dapatkan_input_kepadatan\` menolak nilai di luar 0 sampai 70 lalu meminta input ulang.

Di persimpangan sungguhan, angka itu datang dari **sensor**, misalnya kamera penghitung atau detektor di aspal. Ada tiga hal yang berubah:

- **Tidak bisa meminta ulang.** Sensor tidak bisa disuruh mengetik lagi. Bacaan 85 harus **dipotong ke 70**, seperti yang ditulis di artikelnya, bukan ditolak.
- **Bacaan berderau.** Satu bacaan yang melonjak bisa membuat lampu hijau tiba-tiba memanjang. Ambil median dari beberapa bacaan terakhir sebelum masuk ke fuzzy.
- **Sensor bisa rusak.** Kabel putus bisa terbaca 0 terus, atau mentok di nilai maksimum. Kontroler yang baik mendeteksinya dan kembali ke **pola waktu tetap** yang aman, alih-alih terus percaya pada angka yang salah.

Keluarannya juga lewat GPIO: tiap lampu dinyalakan lewat relai atau driver, karena pin mikrokontroler tidak kuat menyalakan lampu lalu lintas secara langsung.`
    },
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Game ular membaca tombol panah lewat \`KeyListener\` dan tidak pernah memikirkan pantulan tombol. Itu karena **keyboard laptop sudah punya mikrokontrolernya sendiri**. Chip di dalam keyboard memindai matriks tombol, menyaring pantulan, lalu mengirim kode tombol yang sudah bersih ke laptop.

Kalau game yang sama dibuat di perangkat genggam dengan empat tombol fisik yang tersambung langsung ke pin, debouncing menjadi tugasmu. Tanpa debouncing, satu tekan panah ATAS bisa terbaca beberapa kali dalam satu tik, dan bug arah berbalik yang dibahas di catatan Pemrograman Game muncul lebih sering.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membiarkan pin masukan mengambang.',
      kenapa: 'Pin tanpa pull-up atau pull-down membaca derau, sehingga tombol tampak ditekan sendiri.',
      benar: 'Aktifkan pull-up internal atau pasang resistor pull-up/pull-down eksternal.'
    },
    {
      salah: 'Menganggap satu perubahan pin sama dengan satu tekan.',
      kenapa: 'Kontak logam memantul, sehingga satu tekan terbaca beberapa kali.',
      benar: 'Saring dengan debouncing berbasis waktu stabil, atau tambahkan filter RC.'
    },
    {
      salah: 'Memakai delay(50) sebagai debounce.',
      kenapa: 'Program diam total selama 50 ms dan tidak bisa mengerjakan hal lain, termasuk membaca tombol lain.',
      benar: 'Cuplik berkala dengan penghitung atau timer, tanpa menghentikan program.'
    },
    {
      salah: 'Mengira ADC 10 bit pasti akurat sampai satu langkah.',
      kenapa: 'Resolusi hanya jarak antar langkah. Derau dan tegangan acuan yang tidak tepat menambah galat.',
      benar: 'Kalibrasi dengan nilai acuan, dan rata-ratakan atau ambil median dari beberapa bacaan.'
    },
    {
      salah: 'Menyalakan motor langsung dari pin PWM.',
      kenapa: 'Motor menarik arus jauh di atas kemampuan pin dan menghasilkan lonjakan tegangan yang bisa merusak chip.',
      benar: 'Pakai transistor atau driver motor beserta dioda pelindung.'
    }
  ],

  analogi: `Bayangkan kamu **menjaga pintu toko** yang punya bel.

Saat pintu dibuka, belnya bergoyang beberapa kali: "ting-ting-ting". Kalau kamu menghitung setiap bunyi sebagai satu tamu, kamu akan mengira tujuh orang masuk. Penjaga yang berpengalaman menunggu belnya diam dulu, lalu menghitung satu tamu. Itulah **debouncing**.

Untuk mengukur tinggi tamu, kamu punya **penggaris dengan 1.024 garis**. Penggaris 5 meter membuat setiap garis berjarak hampir 5 mm. Penggaris 1,1 meter jauh lebih rapat, tetapi orang yang lebih tinggi dari 1,1 meter tidak bisa diukur. Itulah **pilihan tegangan acuan ADC**.

Untuk mengatur terangnya toko, lampunya hanya bisa nyala atau mati. Kalau kamu menyalakan dan mematikannya sangat cepat, separuh waktu nyala, mata tamu melihat toko yang **setengah terang**. Itulah **PWM**.`,

  latihan: [
    'Ubah ambang debounce di contoh kode menjadi 10 ms. Berapa milidetik keterlambatan pengenalan tombolnya?',
    'Sensor cahaya mengeluarkan 0 sampai 3,3 V. Hitung resolusinya dengan acuan 5 V. Mana yang lebih baik, acuan 5 V atau 1,1 V?',
    'Berapa nilai analogWrite untuk mendapatkan rata-rata 3,3 V dari 5 V?',
    'Rancang fungsi pembaca sensor yang mengambil median dari 5 bacaan terakhir dan memotong nilai di luar rentang.',
    'Kenapa PWM 490 Hz cocok untuk LED tetapi kurang cocok untuk motor yang berdengung? Cari tahu apa yang berubah kalau frekuensinya dinaikkan.'
  ],
  kunci: [
    {
      petunjuk: 'Sinyalnya baru diterima setelah stabil 10 ms. Dihitung dari pantulan **terakhir**, bukan dari sentuhan pertama.',
      bahasa: 'c',
      kode: `#include <stdio.h>
static const char *S = "00000" "1010110111" "11111111111111111111111111111111111111111111" "01001110100" "000000000000000000";
static int tekan(int stabil, int *kapan) {
    int keadaan = 0, hitung = 0, n = 0; *kapan = -1;
    for (int i = 0; S[i]; i++) {
        int b = S[i] - '0';
        if (b == keadaan) { hitung = 0; continue; }
        if (++hitung >= stabil) { keadaan = b; hitung = 0; if (b && ++n == 1) *kapan = i; }
    }
    return n;
}
int main(void) {
    int uji[] = {3, 5, 10, 20, 60}, k;
    for (int i = 0; i < 5; i++) {
        int n = tekan(uji[i], &k);
        if (n) printf("stabil %2d ms: %d tekan, dikenali ms ke-%d, terlambat %d ms\\n", uji[i], n, k, k - 5);
        else printf("stabil %2d ms: tidak pernah dikenali\\n", uji[i]);
    }
    return 0;
}`,
      keluaran: `stabil  3 ms: 1 tekan, dikenali ms ke-14, terlambat 9 ms
stabil  5 ms: 1 tekan, dikenali ms ke-16, terlambat 11 ms
stabil 10 ms: 1 tekan, dikenali ms ke-21, terlambat 16 ms
stabil 20 ms: 1 tekan, dikenali ms ke-31, terlambat 26 ms
stabil 60 ms: tidak pernah dikenali`,
      catatan: `Terlambat **16 ms** dari sentuhan pertama: sekitar 7 ms masa pantulan, lalu 10 ms menunggu stabil.

Tidak ada orang yang merasakannya. Yang mulai terasa kira-kira di atas 50 sampai 100 ms.

**Baris terakhir menunjukkan batas sebaliknya.** Tombolnya hanya tertekan stabil selama kurang dari 50 ms, sehingga ambang 60 ms menelannya.`
    },
    {
      petunjuk: 'Satu langkah = acuan ÷ 1024. Lalu bandingkan rentangnya dengan keluaran sensor.',
      jawab: `| Acuan | Satu langkah | Sensor 0–3,3 V |
|---|---|---|
| 5 V | 5 / 1024 = **4,88 mV** | terbaca 0 sampai sekitar 675, semuanya muat |
| 1,1 V | 1,07 mV | di atas 1,1 V semuanya terbaca **1023** |

**Yang lebih baik: acuan 5 V.** Acuan 1,1 V memang lebih teliti, tetapi membuang dua pertiga rentang sensornya. Saat ruangan agak terang, bacaannya sudah mentok.

**Yang lebih baik lagi:** sambungkan pin 3,3 V papannya ke pin AREF, lalu panggil \`analogReference(EXTERNAL)\`. Satu langkahnya menjadi 3,22 mV, dan seluruh 1024 langkahnya terpakai.

**Panggil \`analogReference\` sebelum \`analogRead\` yang pertama.** Kalau pin AREF diberi tegangan luar sementara acuannya masih bawaan, keduanya terhubung di dalam chip dan bisa merusaknya.`
    },
    {
      petunjuk: 'Berapa bagian dari 5 V itu 3,3 V? Kalikan dengan 255.',
      jawab: `3,3 / 5 = 0,66, lalu 0,66 × 255 = 168,3 → **\`analogWrite(pin, 168)\`**

Hasilnya 168 / 255 × 5 V = 3,29 V rata-rata.

**Jangan dipakai untuk menyalakan alat 3,3 V.** Yang 3,3 V hanya **rata-ratanya**. Pinnya tetap berpindah antara 0 V dan 5 V penuh, ratusan kali per detik. Chip 3,3 V akan merasakan 5 V itu, dan rusak.

PWM cocok untuk sesuatu yang lambat menanggapi sehingga meratakannya sendiri: mata yang melihat LED, atau motor yang berputar. Untuk tegangan yang benar-benar rata, tambahkan penyaring RC, atau pakai regulator 3,3 V.`
    },
    {
      petunjuk: 'Simpan lima bacaan terakhir di antrean melingkar. Salin, urutkan salinannya, ambil yang di tengah.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <string.h>
#define N 5
static int buf[N], isi = 0, pos = 0;

static int baca_bersih(int mentah, int bawah, int atas) {
    if (mentah < bawah) mentah = bawah;
    if (mentah > atas)  mentah = atas;
    buf[pos] = mentah; pos = (pos + 1) % N; if (isi < N) isi++;
    int s[N]; memcpy(s, buf, sizeof s);
    for (int i = 1; i < isi; i++)                       /* insertion sort: cukup untuk lima angka */
        for (int j = i; j > 0 && s[j] < s[j - 1]; j--) { int t = s[j]; s[j] = s[j - 1]; s[j - 1] = t; }
    return s[isi / 2];
}
int main(void) {
    int data[] = {270, 271, 272, 1023, 271, 273, 274, -5, 275, 276};
    double rata = 0;
    printf("mentah  bersih  rata-rata 5 terakhir\\n");
    for (int i = 0; i < 10; i++) {
        int m = baca_bersih(data[i], 0, 500);
        rata = 0; int n = i < 4 ? i + 1 : 5;
        for (int j = 0; j < n; j++) rata += data[i - j];
        printf("%6d  %6d  %8.1f\\n", data[i], m, rata / n);
    }
    return 0;
}`,
      keluaran: `mentah  bersih  rata-rata 5 terakhir
   270     270     270.0
   271     271     270.5
   272     271     271.0
  1023     272     459.0
   271     271     421.4
   273     272     422.0
   274     273     422.6
    -5     273     367.2
   275     273     217.6
   276     274     218.6`,
      catatan: `**Median membuang lonjakan.** Satu bacaan 1023 tidak pernah muncul di kolom bersihnya, sedangkan rata-rata terseret sampai di atas 420 selama empat bacaan berturut-turut.

**Harganya:** perubahan yang sungguhan juga terlambat dua bacaan, karena harus muncul tiga kali dulu untuk menjadi median.

**Urutannya penting:** yang diurutkan adalah **salinannya**. Kalau antreannya sendiri yang diurutkan, urutan waktunya hilang.`
    },
    {
      petunjuk: 'Berapa frekuensi yang bisa didengar telinga manusia? Lalu, siapa yang melambat kalau frekuensinya terlalu tinggi?',
      jawab: `**Untuk LED:** mata tidak melihat kedipan di atas kira-kira 100 Hz. 490 Hz sudah lebih dari cukup.

**Untuk motor:** 490 Hz ada di tengah rentang pendengaran (20 Hz sampai 20 kHz). Kumparan motornya ikut bergetar pada frekuensi itu, dan terdengar sebagai **dengungan**.

**Kalau dinaikkan ke atas 20 kHz,** dengungannya hilang dari pendengaran, dan arusnya lebih rata sehingga putarannya lebih halus.

**Yang ikut berubah:**

- Transistor penggeraknya lebih sering berpindah, sehingga lebih panas. Sebagian modul penggerak murah tidak sanggup mengikuti
- Di ATmega328P, frekuensi PWM dan \`millis()\` bisa memakai timer yang sama. Mengubah Timer0 membuat \`delay()\` dan \`millis()\` ikut kacau. Pakai pin 9 atau 10, yang memakai Timer1

**Kalau terlalu rendah,** misalnya 30 Hz, motornya bergetar dan LED-nya berkedip.`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-adc-dac',
  judul: 'ADC & DAC dari Dalam: SAR, Sample-and-Hold & Aliasing',
  kategori: 'tertanam',
  tag: ['SAR', 'sample-and-hold', 'impedansi sumber', 'aliasing', 'oversampling', 'DAC', 'R-2R', 'tapis RC'],
  ringkas: 'ADC 10 bit yang disambung sembarangan bisa hanya memberi 6 bit yang benar. Sisanya hilang sebelum sempat dibaca.',

  fungsi: `**Memahami apa yang terjadi di antara kaki chip dan angka yang kamu terima, supaya angka itu bisa dipercaya.**

Terpakai di:

- **Sensor** yang nilainya melompat-lompat tanpa sebab
- **Pengukur baterai**, timbangan, dan detak jantung
- **Suara**: merekam dan memutar
- **Membaca lembar data** bagian "ADC characteristics"`,

  feynman: {
    inti: `Tebak angka antara 0 dan 1.023. Cara terbaik: "Di atas 512?" Ya. "Di atas 768?" Tidak. "Di atas 640?" Sepuluh pertanyaan, selesai. Itulah persis yang dilakukan ADC, dengan **pembanding** sebagai penjawab dan **DAC** kecil sebagai penanya.

Masalahnya, angkanya bisa **bergerak** saat kamu sedang bertanya. Karena itu ada foto dulu: sebuah kapasitor mungil diisi sampai sama dengan tegangannya, lalu disambungkan ke luar **diputus**. Sekarang tegangannya diam, dan sepuluh pertanyaan itu bisa dijawab dengan tenang.

Foto itu butuh waktu. Kapasitornya diisi lewat kabel sensormu. Kalau sensormu lemah (hambatannya besar), kapasitornya belum penuh saat pintunya ditutup. Yang kamu ukur adalah campuran antara sensor ini dan **sisa dari sensor sebelumnya**.`,
    istilah: [
      { awam: 'menebak dari bit terbesar ke terkecil', teknis: 'SAR (successive approximation)' },
      { awam: 'memotret tegangan lalu menahannya', teknis: 'sample-and-hold' },
      { awam: 'lemahnya sumber mengisi kapasitor', teknis: 'impedansi sumber' },
      { awam: 'gelombang cepat yang menyamar menjadi lambat', teknis: 'aliasing' },
      { awam: 'mengubah angka menjadi tegangan', teknis: 'DAC' }
    ],
    uji: [
      'Kenapa bacaan satu kanal bisa ikut berubah saat kanal sebelahnya berubah?',
      'Kenapa sedikit derau justru dibutuhkan supaya merata-ratakan ada gunanya?',
      'Kenapa penyaring anti-aliasing harus rangkaian, bukan program?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung apakah sebuah sensor cukup kuat untuk ADC-mu, memilih laju cuplik, dan memeriksa hasilnya.',
    alat: ['Arduino atau ESP32', 'Potensiometer 10 kΩ', 'Resistor 1 MΩ', 'Kapasitor 100 nF', 'Multimeter'],
    langkah: [
      { judul: 'Baca pembagi tegangan 10 kΩ', isi: 'Bandingkan dengan multimeter.' },
      { judul: 'Ganti dengan resistor 1 MΩ', isi: 'Lihat bacaannya bergeser mengikuti kanal sebelumnya.' },
      { judul: 'Pasang 100 nF ke tanah di kaki ADC', isi: 'Bacaannya kembali benar.' },
      { judul: 'Cetak 200 bacaan berturut-turut', isi: 'Hitung simpangannya. Itulah deraunya.' },
      { judul: 'Rata-ratakan selama 20 milidetik', isi: 'Dengung listrik 50 Hz hilang.' }
    ],
    cek: [
      'Hambatan sumbernya di bawah batas lembar data, atau ada kapasitor',
      'Laju cuplik lebih dari dua kali frekuensi tertinggi yang masuk',
      'Satu bacaan dibandingkan dengan alat ukur lain'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: sepuluh pertanyaan ya atau tidak',

  konsep: `
**SAR**: \`N\` bit butuh \`N\` langkah. ATmega328P: 13 detak pada 125 kHz = 104 µs, sekitar 9.600 cuplikan per detik.

**Jenis lain**

| Jenis | Kecepatan | Ketelitian | Contoh |
|---|---|---|---|
| Flash | miliaran per detik | 6–8 bit | osiloskop |
| SAR | ribuan–jutaan | 10–18 bit | hampir semua mikrokontroler |
| Sigma-delta | 10–100 ribu | 16–24 bit | timbangan, suara |

**Tanpa sample-and-hold**, sinyal tidak boleh berubah lebih dari satu langkah selama konversi:

\`f maksimum = 1/(π·2ᴺ·T)\`

Untuk 10 bit dan 104 µs: hanya **3 Hz**.

**Mengisi kapasitornya**: \`sisa galat = e^(−t/RC)\`. Untuk galat di bawah setengah langkah pada N bit: \`t ≥ (N + 1)·0,693·R·C\`.

Jalan keluar untuk sensor yang lemah: kapasitor 100 nF di kaki ADC (kalau sinyalnya lambat), penguat penyangga, waktu cuplik yang lebih panjang, atau membuang bacaan pertama setelah berganti kanal.

**Aliasing**: \`f terlihat = selisih f dengan kelipatan fs terdekat\`. Dengung 50 Hz yang dicuplik setiap 100 ms terlihat sebagai pergeseran **tetap**.

**Oversampling**: \`4ⁿ\` cuplikan menambah \`n\` bit, **asal** ada derau minimal sekitar setengah langkah. Tanpa derau, semua cuplikannya sama, dan rata-ratanya juga.

**DAC**

- *Tangga R–2R*: hanya dua nilai resistor. Yang penting **perbandingannya**. Kalau bobot bit teratas meleset lebih dari satu langkah, angka yang lebih besar bisa menghasilkan tegangan yang lebih kecil
- *PWM + RC*: gratis, tetapi harus memilih: riak kecil atau tanggapan cepat
- *I2S*: untuk suara

**Bit yang benar-benar berguna (ENOB)** selalu lebih kecil daripada yang tertulis. ADC 12 bit di dalam ESP32 biasanya memberi 9–10 bit yang bisa dipercaya, dan melengkung di kedua ujungnya.

Kuantisasi dan pencuplikan suara ada di Komunikasi Data. Penguat dan tapisnya ada di Elektronika Dasar.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`uint16_t sar(double v, double vref, int n) {
    uint16_t k = 0;
    for (int b = n - 1; b >= 0; b--) {
        uint16_t coba = k | (1u << b);              /* bagaimana kalau bit ini 1? */
        double dac = coba * vref / (1u << n);
        if (v >= dac) k = coba;                     /* ya: simpan bitnya */
    }
    return k;
}`,
      penjelasan: `
Ini pencarian biner yang dibuat dari tembaga. \`dac\` adalah DAC sungguhan di dalam chip, dan \`v >= dac\` adalah satu pembanding.

Setiap bit diputuskan **sekali** dan tidak pernah ditinjau ulang. Kalau tegangannya berubah setelah bit teratas diputuskan, keputusan itu sudah terkunci. Semua bit di bawahnya hanya berusaha menutupi kesalahannya. Karena itu \`v\` harus diam, dan itulah tugas sample-and-hold.

Bit pertama butuh ketenangan paling lama, karena DAC-nya melompat paling jauh. Chip yang dijalankan terlalu cepat kehilangan ketelitian justru di bit-bit bawahnya.
`
    }
  ],

  kode: {
    c: String.raw`/* Menebak bit demi bit, sinyal yang bergerak, sumber yang lemah, dengung yang menyamar, oversampling, dan DAC */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define PI 3.14159265358979
static unsigned benih = 5;                                     /* acak buatan sendiri: hasilnya sama di semua komputer */
static double acak(void) { benih = benih * 1664525u + 1013904223u; return benih / 4294967296.0; }
static double gauss(void) { double s = 0; for (int i = 0; i < 12; i++) s += acak(); return s - 6; }

static double sinyal(double f, double t) { return 2.5 + 2.5 * sin(2 * PI * f * t); }
static int sar(double f, double t, int tahan) {                 /* 10 bit, 8 mikrodetik setiap bit */
    double v = sinyal(f, t); int k = 0;
    for (int b = 9; b >= 0; b--) {
        if (!tahan) v = sinyal(f, t + (9 - b) * 8e-6);          /* tegangannya terus bergerak */
        int coba = k | (1 << b); if (v >= coba * 5.0 / 1024) k = coba;
    }
    return k;
}

int main(void) {
    printf("1) Menebak 3,30 V (acuan 5 V)\n  ");
    int k = 0;
    for (int b = 9; b >= 0; b--) {
        int coba = k | (1 << b), ya = 3.30 >= coba * 5.0 / 1024; if (ya) k = coba;
        if (b > 4) printf(" >= %.3f? %s;", coba * 5.0 / 1024, ya ? "ya" : "tidak");
    }
    printf(" ... hasil %d = %.4f V\n", k, k * 5.0 / 1024);

    printf("\n2) Sinyal bergerak selama konversi. Salah paling besar (langkah)\n");
    double F[] = {1, 10, 100, 1000};
    for (int i = 0; i < 4; i++) {
        int m[2] = {0, 0};
        for (int n = 0; n < 4000; n++) {
            double t = acak(); int benar = (int)(sinyal(F[i], t) * 1024 / 5);
            for (int h = 0; h < 2; h++) { int e = abs(sar(F[i], t, h) - benar); if (e > m[h]) m[h] = e; }
        }
        printf("   %4.0f Hz: tanpa ditahan %3d, dengan sample-and-hold %d\n", F[i], m[0], m[1]);
    }

    printf("\n3) Kanal sebelumnya 5 V, sekarang membaca sensor 1,00 V\n");
    struct { const char *n; double t, c, dalam; } C[] = {{"ATmega328P (12 us, 14 pF)", 12e-6, 14e-12, 10e3}, {"STM32F1 tercepat (0,107 us, 8 pF)", 0.107e-6, 8e-12, 1e3}};
    double R[] = {1e3, 10e3, 100e3, 1e6};
    for (int i = 0; i < 2; i++) {
        printf("   %-34s", C[i].n);
        for (int j = 0; j < 4; j++) printf(" %4.0fk: %.2f V", R[j] / 1e3, 1 + 4 * exp(-C[i].t / ((R[j] + C[i].dalam) * C[i].c)));
        printf("\n");
    }

    printf("\n4) Dengung listrik 50 Hz terlihat sebagai\n  ");
    double J[] = {100, 21, 15, 7};
    for (int i = 0; i < 4; i++) { double fs = 1000 / J[i]; printf(" tiap %.0f ms: %.1f Hz;", J[i], fabs(50 - round(50 / fs) * fs)); }
    double s1 = 0, s2 = 0;
    for (int i = 0; i < 20; i++) { s1 += sin(2 * PI * 50 * i / 1000.0 + 1); if (i < 13) s2 += sin(2 * PI * 50 * i / 1000.0 + 1); }
    printf("\n   rata-rata 20 ms menyisakan %.3f dari dengungnya, rata-rata 13 ms menyisakan %.3f\n", fabs(s1 / 20), fabs(s2 / 13));

    printf("\n5) Tegangan sebenarnya 100,30 langkah, dibulatkan ADC, dirata-ratakan 256 kali\n");
    double D[] = {0, 0.1, 0.5, 2};
    for (int i = 0; i < 4; i++) { double s = 0; for (int n = 0; n < 256; n++) s += floor(100.30 + D[i] * gauss() + 0.5); printf("   derau %.1f langkah: %.2f\n", D[i], s / 256); }

    printf("\n6) DAC 8 bit: kode 127 lalu 128\n");
    double E[] = {0, -0.004, -0.02};
    for (int i = 0; i < 3; i++) { double a = 127 * 5.0 / 256, z = 128 * (1 + E[i]) * 5.0 / 256; printf("   bobot bit teratas meleset %.1f%%: %.4f V -> %.4f V%s\n", E[i] * 100, a, z, z < a ? "  <- malah TURUN" : ""); }
    printf("   PWM 50%% + RC (10k, 1 uF):");
    double P[] = {490, 976, 31250};
    for (int i = 0; i < 3; i++) { double a = exp(-0.5 / P[i] / 0.01); printf(" %.0f Hz riak %.0f mV;", P[i], 5000 * (1 - a) / (1 + a)); }
    printf(" waktu mengendap %.0f ms\n", 0.01 * log(512) * 1000);
    return 0;
}`
  },

  output: `1) Menebak 3,30 V (acuan 5 V)
   >= 2.500? ya; >= 3.750? tidak; >= 3.125? ya; >= 3.438? tidak; >= 3.281? ya; ... hasil 675 = 3.2959 V

2) Sinyal bergerak selama konversi. Salah paling besar (langkah)
      1 Hz: tanpa ditahan   1, dengan sample-and-hold 0
     10 Hz: tanpa ditahan   3, dengan sample-and-hold 0
    100 Hz: tanpa ditahan  21, dengan sample-and-hold 0
   1000 Hz: tanpa ditahan 132, dengan sample-and-hold 0

3) Kanal sebelumnya 5 V, sekarang membaca sensor 1,00 V
   ATmega328P (12 us, 14 pF)             1k: 1.00 V   10k: 1.00 V  100k: 1.00 V 1000k: 2.71 V
   STM32F1 tercepat (0,107 us, 8 pF)     1k: 1.00 V   10k: 2.19 V  100k: 4.50 V 1000k: 4.95 V

4) Dengung listrik 50 Hz terlihat sebagai
   tiap 100 ms: 0.0 Hz; tiap 21 ms: 2.4 Hz; tiap 15 ms: 16.7 Hz; tiap 7 ms: 50.0 Hz;
   rata-rata 20 ms menyisakan 0.000 dari dengungnya, rata-rata 13 ms menyisakan 0.111

5) Tegangan sebenarnya 100,30 langkah, dibulatkan ADC, dirata-ratakan 256 kali
   derau 0.0 langkah: 100.00
   derau 0.1 langkah: 100.04
   derau 0.5 langkah: 100.34
   derau 2.0 langkah: 100.30

6) DAC 8 bit: kode 127 lalu 128
   bobot bit teratas meleset 0.0%: 2.4805 V -> 2.5000 V
   bobot bit teratas meleset -0.4%: 2.4805 V -> 2.4900 V
   bobot bit teratas meleset -2.0%: 2.4805 V -> 2.4500 V  <- malah TURUN
   PWM 50% + RC (10k, 1 uF): 490 Hz riak 255 mV; 976 Hz riak 128 mV; 31250 Hz riak 4 mV; waktu mengendap 62 ms`,

  proyek: [
    {
      nama: 'Kejadian yang jatuh di antara dua cuplikan (laptopku, 2026)',
      isi: `Suhu GPU laptopku naik dari 57 ke 86 °C dengan tetapan waktu sekitar **86 detik**. Untuk sinyal selambat itu, mencuplik sekali per detik sudah berlebihan. Grafiknya halus, dan setiap titiknya bisa dipercaya.

Tetapi laptop yang sama mati mendadak **empat kali**, dan salah satu dugaannya adalah lonjakan arus. Lonjakan seperti itu berlangsung dalam **milidetik**. Pemantau yang mencuplik sekali per detik hampir pasti melewatkannya, lalu menampilkan grafik yang tenang tepat sebelum layarnya mati.

Jadi kalimat "di catatannya tidak ada apa-apa" punya dua arti yang berbeda: memang tidak terjadi apa-apa, atau alat ukurnya terlalu lambat untuk melihatnya. Sebelum mempercayai grafik yang tenang, tanyakan dulu laju cupliknya. Untuk menangkap milidetik, yang dibutuhkan adalah osiloskop atau pengunci nilai puncak, bukan catatan yang lebih panjang.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyambungkan sensor berhambatan 1 MΩ langsung ke ADC.', kenapa: 'Kapasitornya tidak sempat penuh, dan kanal lain ikut terbaca.', benar: 'Kapasitor 100 nF atau penguat penyangga.' },
    { salah: 'Merata-ratakan 1.000 kali supaya teliti.', kenapa: 'Kesalahan acuan dan kelengkungan tidak ikut hilang.', benar: 'Kalibrasi dua titik dulu, baru rata-ratakan.' },
    { salah: 'Memakai catu USB sebagai acuan.', kenapa: 'Tegangannya 4,7–5,2 V dan berubah menurut beban.', benar: 'Acuan dalam chip, atau ukur perbandingan (ratiometrik).' },
    { salah: 'Menyaring dengung setelah dicuplik lambat.', kenapa: 'Ia sudah menyamar menjadi sinyal lambat.', benar: 'Rangkaian RC sebelum ADC.' }
  ],

  analogi: `Bayangkan **memotret kipas yang berputar**.

Tanpa lampu kilat, bilahnya buram: itulah ADC tanpa sample-and-hold. Dengan lampu kilat, bilahnya tajam. Tetapi kalau lampu kilatnya menyala tepat sekali setiap putaran, kipasnya tampak **diam**.

Fotonya tajam, dan tetap berbohong. Kilat yang cukup cepat dan cukup sering adalah dua hal yang berbeda.`,

  latihan: [
    'ADC 12 bit dengan acuan 3,3 V. Berapa besar satu langkahnya, dan berapa hasil untuk 1,2 V?',
    'C = 14 pF, R total = 50 kΩ, 10 bit. Berapa waktu isi minimalnya? Cukupkah 1,5 detak pada 1 MHz?',
    'Getaran 120 Hz dicuplik 100 kali per detik. Frekuensi berapa yang terlihat? Berapa laju minimal yang aman?',
    'Tulis pembaca ADC yang tahan pencilan dan dengung 50 Hz, lalu bandingkan galatnya dengan satu bacaan dan dengan rata-rata biasa.',
    'Rancang rangkaian dan program untuk mengukur tegangan aki motor (9–15 V, dengan lonjakan sampai 60 V) memakai mikrokontroler 3,3 V.'
  ],
  kunci: [
    {
      petunjuk: 'Acuan dibagi 2¹².',
      jawab: `3,3/4.096 = **0,81 mV**

1,2/3,3 × 4.096 = **1.489**`
    },
    {
      petunjuk: '(N + 1) × 0,693 × RC.',
      jawab: `11 × 0,693 × 50.000 × 14 × 10⁻¹² = **5,3 µs**

1,5 detak pada 1 MHz = 1,5 µs: **tidak cukup**. Turunkan detaknya ke 250 kHz (6 µs), atau pasang kapasitor.`
    },
    {
      petunjuk: 'Selisih dengan kelipatan 100 yang terdekat.',
      jawab: `120 − 100 = **20 Hz**

Di atas 240 per detik. Praktiknya 500–1.000, ditambah tapis RC sebelum ADC.`
    },
    {
      petunjuk: 'Median membuang pencilan. Rata-rata selama tepat 20 milidetik membuang dengungnya. Pakai keduanya, dengan urutan itu.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
static double t_kini;                                            /* milidetik */
static uint32_t benih = 8;                                       /* acak buatan sendiri: hasilnya sama di semua komputer */
static int acak(int n) { benih = benih * 1664525u + 1013904223u; return (int)((benih >> 16) % (uint32_t)n); }
static int adc(void) {                                           /* sensor 512 + dengung + derau + sesekali lonjakan */
    double v = 512 + 25 * sin(2 * 3.14159265 * 50 * t_kini / 1000 + 0.7) + (acak(7) - 3);
    if (acak(25) == 0) v += 300;
    return (int)v;
}
static int banding(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }
static double satu(void) { double v = adc(); t_kini += 20; return v; }
static double rata(void) { double s = 0; for (int i = 0; i < 20; i++) { s += adc(); t_kini += 1; } return s / 20; }
static double tahan(void) {                                      /* median dari 5 bacaan cepat, 20 kali dalam 20 ms */
    double s = 0;
    for (int i = 0; i < 20; i++) { int m[5]; for (int j = 0; j < 5; j++) m[j] = adc(); qsort(m, 5, sizeof *m, banding); s += m[2]; t_kini += 1; }
    return s / 20;
}
static void uji(const char *n, double (*f)(void)) {
    double k = 0, besar = 0;
    for (int i = 0; i < 500; i++) { t_kini += acak(17); double e = fabs(f() - 512); k += e * e; if (e > besar) besar = e; }
    printf("%-28s galat biasa %5.1f, terbesar %5.1f langkah\\n", n, sqrt(k / 500), besar);
}
int main(void) {
    uji("satu bacaan", satu); uji("rata-rata 20 ms", rata); uji("median lalu rata-rata 20 ms", tahan);
    return 0;
}`,
      keluaran: `satu bacaan                  galat biasa  54.8, terbesar 324.0 langkah
rata-rata 20 ms              galat biasa  18.5, terbesar  60.0 langkah
median lalu rata-rata 20 ms  galat biasa   1.2, terbesar  14.4 langkah`,
      catatan: `Rata-rata biasa menghapus dengungnya, tetapi satu lonjakan 300 tetap menggeser hasilnya 15 langkah. Median membuangnya lebih dulu.

Keduanya memakai waktu yang sama. Yang berbeda hanya jumlah bacaan per milidetik.`
    },
    {
      petunjuk: 'Rencanakan untuk 60 volt, bukan untuk 12.',
      jawab: `**Rangkaian, dari aki ke pin**

1. Sekring kecil, lalu dioda TVS (misalnya 24 V) ke tanah. Lonjakan dipotong di sini
2. Pembagi 100 kΩ dan 20 kΩ: 15 V menjadi 2,5 V, 18 V menjadi 3,0 V. Hambatan sumbernya 16,7 kΩ
3. Kapasitor 100 nF di titik tengahnya: menyaring derau busi dan menguatkan sumbernya. RC = 1,7 ms
4. Resistor 1 kΩ ke pin, dan dioda penjepit ke 3,3 V

**Arus bocornya**: 12/120.000 = 0,1 mA. Sebulan 72 mAh dari aki 5.000 mAh. Boleh, tetapi untuk alat yang ditinggal berbulan-bulan, putuskan pembaginya dengan MOSFET saat tidak mengukur.

**Program**

- Acuan dari dalam chip atau chip acuan terpisah, bukan catu 3,3 V-nya
- Kalibrasi di 10 V dan 14 V dengan multimeter, simpan dua angka itu
- Median 5, lalu rata-rata 20 ms. Laporkan setiap detik

**Yang ditampilkan**: bukan persen. Tegangan aki hanya berarti saat motornya diam 10 menit. Tampilkan "mengisi" (di atas 13,2), "baik" (12,4–12,8), "lemah" (di bawah 12,2), dan tegangan **terendah saat distarter**. Di bawah 9,6 V saat starter berarti akinya hampir mati. Untuk menangkap itu, cuplik setiap 5 ms dan simpan nilai terkecilnya.`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-interupsi',
  judul: 'Interupsi, Timer & Data Bersama',
  kategori: 'tertanam',
  tag: ['interupsi', 'ISR', 'polling', 'volatile', 'atomic', 'ring buffer', 'timer', 'prescaler'],
  ringkas: 'Interupsi membuat mikrokontroler langsung bereaksi pada kejadian tanpa terus-menerus mengecek, tetapi kode yang menyela program utama membawa jenis bug baru saat keduanya memakai data yang sama.',

  fungsi: `**Bereaksi pada kejadian tepat waktu dan menjalankan sesuatu pada selang waktu yang presisi, tanpa membuat program utama menunggu.**

Terpakai di:

- **Masukan cepat** — pulsa sensor putaran roda, encoder motor, tombol darurat
- **Komunikasi** — byte yang masuk lewat UART, SPI, atau I2C
- **Pewaktuan** — detak 1 ms untuk jam sistem, pencuplikan sensor berkala, PWM
- **Bangun dari tidur** — chip tidur hemat daya dan dibangunkan oleh kejadian

Interupsi adalah alasan mikrokontroler kecil bisa terasa responsif. Ia juga sumber bug yang paling sulit dicari, karena bug-nya hanya muncul saat interupsi datang di saat yang "salah".`,

  feynman: {
    inti: `Bayangkan kamu sedang memasak dan menunggu paket kurir. Ada dua cara.

**Polling**: setiap beberapa menit kamu berhenti memasak dan melongok ke pintu. Kalau kurir datang lalu pergi di antara dua kali kamu melongok, paketnya terlewat.

**Interupsi**: kamu memasang **bel**. Saat bel berbunyi, kamu menaruh spatula, membuka pintu sebentar, lalu kembali memasak dari langkah terakhir. Kode yang dijalankan saat bel berbunyi disebut **ISR**, dan ia harus **sesingkat mungkin**: terima paket, taruh di meja, kembali.

Masalahnya muncul kalau bel berbunyi saat kamu **sedang menulis angka di buku catatan**. Kamu baru menulis setengah angka, lalu tamu mengubah angka itu, lalu kamu melanjutkan setengah sisanya. Hasilnya angka campuran yang tidak pernah benar. Karena itu, data yang dipakai bersama ISR dan program utama perlu dilindungi.`,
    istilah: [
      { awam: 'melongok berkala', teknis: 'polling' },
      { awam: 'bel yang menyela pekerjaan', teknis: 'interupsi' },
      { awam: 'yang dikerjakan saat bel berbunyi', teknis: 'ISR (Interrupt Service Routine)' },
      { awam: 'meja tempat menaruh paket', teknis: 'ring buffer / antrean' },
      { awam: 'angka campuran setengah lama setengah baru', teknis: 'torn read (pembacaan tidak atomik)' }
    ],
    uji: [
      'Kenapa polling bisa melewatkan pulsa sensor yang pendek?',
      'Kenapa ISR tidak boleh memanggil delay atau mencetak teks panjang?',
      'Bagaimana angka 255 bisa terbaca sebagai 511 di CPU 8-bit?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih antara polling dan interupsi, menulis ISR yang singkat, mengoper data dari ISR ke program utama dengan aman, dan menghitung nilai timer untuk periode tertentu.',
    alat: ['gcc untuk simulasi', 'Lembar data bagian Interrupts dan Timer/Counter', 'Opsional: Arduino Uno'],
    langkah: [
      { judul: 'Tentukan kejadian yang butuh interupsi',
        isi: `Kejadian yang singkat, jarang, atau harus segera ditangani cocok untuk interupsi. Kejadian lambat yang selalu ada, seperti suhu ruangan, cukup di-polling.` },
      { judul: 'Tulis ISR sesingkat mungkin',
        isi: `ISR hanya mencatat: set bendera, simpan byte ke antrean, atau tambah penghitung. Pekerjaan berat seperti menghitung, mencetak, atau menunggu dilakukan di program utama.` },
      { judul: 'Tandai variabel bersama dengan volatile',
        isi: `Tanpa \`volatile\`, kompiler boleh menganggap variabel tidak berubah di dalam loop dan hanya membacanya sekali. Program utama lalu tidak pernah melihat perubahan dari ISR.` },
      { judul: 'Lindungi data yang lebih lebar dari CPU',
        isi: `Di CPU 8-bit, membaca \`uint16_t\` atau \`uint32_t\` butuh beberapa instruksi. Matikan interupsi sebentar saat menyalin (di AVR: \`ATOMIC_BLOCK\` atau \`cli()\` / \`sei()\`), lalu bekerja dengan salinannya.` },
      { judul: 'Hitung nilai timer',
        isi: `Nilai banding = frekuensi CPU / prescaler x periode - 1. Pilih prescaler yang membuat hasilnya bilangan bulat dan muat di register (65.535 untuk timer 16-bit).` }
    ],
    cek: [
      'ISR tidak berisi delay, print, atau perhitungan panjang',
      'Semua variabel yang ditulis ISR dan dibaca program utama bertanda volatile',
      'Variabel bersama yang lebih lebar dari 8 bit dibaca di dalam blok atomik',
      'Antrean ISR punya penanganan saat penuh'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kode yang bisa menyela kapan saja',

  konsep: `
**Polling vs interupsi**

| Aspek | Polling | Interupsi |
|---|---|---|
| Cara kerja | program mengecek pin berulang-ulang | perangkat keras memanggil ISR saat kejadian |
| Kejadian singkat | bisa terlewat | tercatat |
| Kerumitan | sederhana, mudah dilacak | butuh perlindungan data bersama |
| Cocok untuk | sinyal lambat yang selalu ada | kejadian cepat, jarang, atau mendesak |

**Aturan menulis ISR**

1. Singkat. Selama ISR berjalan, interupsi lain biasanya tertunda.
2. Jangan menunggu. Tidak ada \`delay\`, tidak ada loop menunggu, dan di Arduino tidak ada \`Serial.print\`.
3. Catat saja. Set bendera, simpan data ke antrean, lalu biarkan program utama yang memprosesnya.

**volatile**

Kata kunci \`volatile\` memberi tahu kompiler bahwa nilai variabel bisa berubah di luar alur program yang terlihat, misalnya oleh ISR atau perangkat keras. Kompiler lalu selalu membacanya dari memori. Tetapi \`volatile\` **tidak** membuat pembacaan menjadi atomik.

**Atomisitas pada CPU 8-bit**

AVR membaca memori per byte. Variabel 16-bit dibaca dalam dua langkah. Kalau interupsi mengubah nilainya di antara dua langkah itu, hasilnya campuran byte lama dan byte baru. Penghitung 0x00FF yang naik menjadi 0x0100 bisa terbaca 0x01FF (511), angka yang tidak pernah ada. Solusinya: matikan interupsi sebentar saat menyalin, atau baca dua kali sampai hasilnya sama.

**Ring buffer: jalur aman dari ISR ke program utama**

Antrean melingkar dengan dua indeks: \`kepala\` hanya ditulis ISR, \`ekor\` hanya ditulis program utama. Karena masing-masing indeks hanya punya satu penulis dan berukuran 8 bit, keduanya bisa bekerja tanpa mematikan interupsi. Ukuran pangkat dua membuat pembungkusan cukup dengan operasi AND. Satu slot sengaja dikosongkan agar "penuh" dan "kosong" bisa dibedakan.

**Timer dan prescaler**

Timer menghitung detak jam CPU, dibagi dulu oleh **prescaler**. Saat hitungannya mencapai nilai banding (di AVR, register \`OCR1A\`), timer memicu interupsi dan mulai dari nol lagi. Dengan 16 MHz dan prescaler 256, satu hitungan = 16 mikrodetik. Untuk periode 200 ms dibutuhkan 12.500 hitungan, jadi nilai bandingnya 12.499.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* ISR tombol hanya menyimpan kode ke antrean */
#define UKURAN 8
static volatile uint8_t buf[UKURAN], kepala, ekor;

ISR(PCINT2_vect) {                     /* dipanggil perangkat keras */
    uint8_t berikut = (kepala + 1) & (UKURAN - 1);
    if (berikut != ekor) { buf[kepala] = baca_tombol(); kepala = berikut; }
}

/* Membaca penghitung 16-bit dengan aman */
volatile uint16_t detak;
uint16_t salinan;
ATOMIC_BLOCK(ATOMIC_RESTORESTATE) {    /* interupsi mati sebentar */
    salinan = detak;
}

/* Timer1: interupsi tiap 200 ms pada 16 MHz */
TCCR1B = (1 << WGM12) | (1 << CS12);   /* mode CTC, prescaler 256 */
OCR1A  = 12499;                        /* 16e6 / 256 x 0,2 - 1     */
TIMSK1 = (1 << OCIE1A);`,
      penjelasan: `
Contoh kode mensimulasikan interupsi dengan memanggil fungsi "ISR" di titik tertentu.

**Bagian 1**: 40 pulsa sensor sepanjang 3 ms datang secara acak, sedangkan loop utama sibuk 25 ms sebelum mengecek pin. Polling hanya menangkap **6 dari 40** (15%). Peluang teoretisnya sekitar 3/26, kira-kira 12%. Interupsi menangkap semuanya, karena perangkat keras mencatat tepi naik meskipun program sedang sibuk.

**Bagian 2**: antrean berukuran 4 hanya bisa menampung 3 kode. Tiga tombol cepat (W, A, D) masuk semua dengan urutan yang benar. Enam tombol beruntun tanpa diambil membuat 3 kode dibuang. Ukuran antrean harus disesuaikan dengan kecepatan program utama mengosongkannya.

**Bagian 3**: penghitung 0x00FF dibaca byte rendahnya (0xFF), lalu ISR menaikkannya menjadi 0x0100, lalu byte tingginya dibaca (0x01). Hasilnya **511**, bukan 255 atau 256. Untuk 0x12FF hasilnya 5119, padahal seharusnya 4863 atau 4864.

**Bagian 4**: nilai \`OCR1A\` untuk berbagai periode. Periode 200 ms bisa dicapai dengan prescaler 64, 256, atau 1024. Dengan prescaler 1024, timer 16-bit paling lama hanya bisa menunggu 4,194 detik.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
 * Polling vs interupsi, antrean ISR, torn read,
 * dan menghitung nilai timer.
 * Interupsi disimulasikan: "ISR" dipanggil pada
 * milidetik tertentu di tengah pekerjaan utama.
 * ============================================ */
#include <stdio.h>
#include <stdint.h>

/* ---------- 1. polling vs interupsi ---------- */
/* Pulsa sensor 3 ms datang di waktu acak semu; loop utama
 * sibuk 25 ms lalu mengecek pin sebentar. */
static int pulsa_aktif(const int *mulai, int n, int t) {
    for (int i = 0; i < n; i++)
        if (t >= mulai[i] && t < mulai[i] + 3) return 1;
    return 0;
}

/* ---------- 2. antrean melingkar ISR -> main ---------- */
#define UKURAN 4                      /* pangkat dua */
static volatile uint8_t buf[UKURAN];
static volatile uint8_t kepala = 0, ekor = 0;
static int dibuang = 0;

static void isr_tombol(uint8_t kode) {        /* dipanggil "ISR" */
    uint8_t berikut = (uint8_t)((kepala + 1) & (UKURAN - 1));
    if (berikut == ekor) { dibuang++; return; }   /* penuh */
    buf[kepala] = kode;
    kepala = berikut;
}

static int ambil(uint8_t *kode) {             /* dipanggil main */
    if (ekor == kepala) return 0;
    *kode = buf[ekor];
    ekor = (uint8_t)((ekor + 1) & (UKURAN - 1));
    return 1;
}

/* ---------- 3. torn read pada CPU 8-bit ---------- */
static volatile uint16_t detak = 0x00FF;

static uint16_t baca_tanpa_kunci(int sela) {
    uint8_t lo = (uint8_t)(detak & 0xFF);     /* baca byte rendah */
    if (sela) detak++;                       /* ISR menyela di sini */
    uint8_t hi = (uint8_t)(detak >> 8);       /* baca byte tinggi */
    return (uint16_t)((hi << 8) | lo);
}

int main(void) {
    int mulai[40], n = 0;
    uint32_t x = 12345;
    for (int t = 0; n < 40; ) {                 /* 40 pulsa */
        x = x * 1103515245u + 12345u;
        t += 40 + (int)((x >> 16) % 160);
        mulai[n++] = t;
    }
    int akhir = mulai[n - 1] + 10, tertangkap = 0;
    for (int t = 0; t < akhir; t += 26)        /* 25 ms kerja + 1 cek */
        if (pulsa_aktif(mulai, n, t)) tertangkap++;
    printf("1) 40 pulsa sensor @3 ms, loop utama sibuk 25 ms\n");
    printf("  polling  : %2d dari 40 tertangkap (%.0f%%)\n",
           tertangkap, 100.0 * tertangkap / 40);
    printf("  interupsi: 40 dari 40 (bendera dicatat saat tepi naik)\n");

    printf("\n2) Antrean ISR berukuran %d (muat %d kode)\n",
           UKURAN, UKURAN - 1);
    const char *urutan = "WAD";              /* 3 tombol dalam 1 tik */
    for (int i = 0; urutan[i]; i++) isr_tombol((uint8_t)urutan[i]);
    printf("  3 tombol cepat: dibuang %d, isi antrean: ", dibuang);
    uint8_t k;
    while (ambil(&k)) printf("%c ", k);
    printf("\n");
    for (int i = 0; i < 6; i++) isr_tombol((uint8_t)('1' + i));
    printf("  6 tombol beruntun: dibuang %d, isi: ", dibuang);
    while (ambil(&k)) printf("%c ", k);
    printf("\n");

    printf("\n3) Membaca penghitung 16-bit di CPU 8-bit\n");
    detak = 0x00FF;
    printf("  tanpa disela          : %u\n", baca_tanpa_kunci(0));
    detak = 0x00FF;
    printf("  disela di antara byte : %u  <- bukan 255, bukan 256\n",
           baca_tanpa_kunci(1));
    detak = 0x12FF;
    printf("  0x12FF disela         : %u (seharusnya %u atau %u)\n",
           baca_tanpa_kunci(1), 0x12FF, 0x1300);

    printf("\n4) Timer1 16-bit, 16 MHz (prescaler:OCR1A)\n");
    int pres[] = {1, 8, 64, 256, 1024};
    double target[] = {0.001, 0.2, 1.0};
    for (int j = 0; j < 3; j++) {
        printf("  periode %.3f s ->", target[j]);
        for (int i = 0; i < 5; i++) {
            double ocr = 16e6 / pres[i] * target[j] - 1;
            if (ocr <= 65535 && ocr == (long)ocr)
                printf(" %d:%ld", pres[i], (long)ocr);
        }
        printf("\n");
    }
    printf("  batas terlama pres 1024: %.3f s\n", 65536 * 1024 / 16e6);
    return 0;
}`
  },

  output: `1) 40 pulsa sensor @3 ms, loop utama sibuk 25 ms
  polling  :  6 dari 40 tertangkap (15%)
  interupsi: 40 dari 40 (bendera dicatat saat tepi naik)

2) Antrean ISR berukuran 4 (muat 3 kode)
  3 tombol cepat: dibuang 0, isi antrean: W A D
  6 tombol beruntun: dibuang 3, isi: 1 2 3

3) Membaca penghitung 16-bit di CPU 8-bit
  tanpa disela          : 255
  disela di antara byte : 511  <- bukan 255, bukan 256
  0x12FF disela         : 5119 (seharusnya 4863 atau 4864)

4) Timer1 16-bit, 16 MHz (prescaler:OCR1A)
  periode 0.001 s -> 1:15999 8:1999 64:249
  periode 0.200 s -> 64:49999 256:12499 1024:3124
  periode 1.000 s -> 256:62499 1024:15624
  batas terlama pres 1024: 4.194 s`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Struktur game ular PBO ternyata mirip program mikrokontroler yang memakai interupsi:

| Game ular (Swing) | Mikrokontroler |
|---|---|
| \`new Timer(DELAY,this)\` dengan \`DELAY = 200\` | interupsi timer tiap 200 ms (OCR1A = 12.499 dengan prescaler 256) |
| \`actionPerformed\` memindahkan ular | ISR timer atau tugas berkala |
| \`keyPressed\` mengubah \`direction\` | ISR tombol |
| variabel \`direction\` | data bersama antara dua "ISR" |

Bug arah berbalik di game ini adalah **masalah data bersama**. Saat ular bergerak ke kanan, menekan ATAS lalu KIRI dalam satu tik membuat penangan tombol menulis \`direction\` dua kali. Pemeriksaan "tidak boleh berbalik" membandingkan dengan arah yang **belum sempat dijalankan**, sehingga KIRI lolos dan ular menabrak dirinya sendiri.

Di Swing, kedua penangan berjalan bergantian di satu thread (Event Dispatch Thread), jadi tidak ada torn read. Di mikrokontroler, ISR benar-benar bisa menyela di tengah instruksi. Perbaikannya sama di kedua tempat: penangan tombol **hanya memasukkan arah ke antrean**, dan tik timer **mengambil satu arah per tik** lalu memeriksanya terhadap arah yang benar-benar sedang dijalankan.`
    },
    {
      nama: 'Program deadlock pthread (tugas Sistem Operasi)',
      isi: `Di tugas deadlock, program awal macet di 117 dari 300 kali percobaan tanpa \`sleep\`. Pelajarannya, bug sinkronisasi muncul **acak, tergantung waktu**. Interupsi membawa sifat yang sama ke mikrokontroler. Torn read di contoh kode hanya terjadi kalau interupsi datang tepat di antara dua instruksi baca. Program bisa berjalan benar ribuan kali di meja uji, lalu gagal di lapangan.

Perbedaannya, di mikrokontroler tanpa sistem operasi tidak ada mutex. Alat perlindungan utamanya adalah **mematikan interupsi sebentar**. Aturannya mirip dengan memegang mutex: pegang sesingkat mungkin, dan jangan pernah menunggu sesuatu di dalamnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengerjakan pekerjaan berat di dalam ISR.',
      kenapa: 'Selama ISR berjalan, interupsi lain tertunda. Byte serial bisa hilang dan timer melenceng.',
      benar: 'ISR hanya mencatat (bendera, antrean, penghitung). Prosesnya di program utama.'
    },
    {
      salah: 'Lupa menandai variabel bersama dengan volatile.',
      kenapa: 'Kompiler boleh menyimpan nilainya di register dan tidak pernah membacanya ulang, sehingga loop menunggu tidak pernah selesai.',
      benar: 'Tandai setiap variabel yang ditulis ISR dan dibaca program utama dengan volatile.'
    },
    {
      salah: 'Mengira volatile sudah membuat pembacaan aman.',
      kenapa: 'volatile hanya memaksa pembacaan dari memori. Variabel 16 atau 32 bit tetap dibaca per byte dan bisa disela di tengah.',
      benar: 'Salin variabel lebar di dalam blok atomik, lalu bekerja dengan salinannya.'
    },
    {
      salah: 'Antrean ISR tanpa pemeriksaan penuh.',
      kenapa: 'Saat penuh, kepala menyusul ekor dan data lama tertimpa tanpa ketahuan.',
      benar: 'Periksa kondisi penuh, buang data baru, dan hitung berapa yang dibuang agar terlihat saat pengujian.'
    },
    {
      salah: 'Memakai polling untuk pulsa yang sangat singkat.',
      kenapa: 'Pulsa yang datang dan pergi di antara dua pengecekan tidak pernah terlihat.',
      benar: 'Pakai interupsi tepi (edge) atau periferal penghitung pulsa.'
    }
  ],

  analogi: `Bayangkan **kasir minimarket** yang juga harus menerima telepon.

Kasir yang memakai **polling** mengecek telepon setiap selesai melayani satu pembeli. Telepon yang berdering sebentar lalu mati tidak pernah terangkat. Kasir yang memakai **interupsi** langsung mengangkat telepon begitu berdering, menulis pesan singkat di **kertas tempel** (antrean), lalu kembali melayani pembeli. Isi pesannya diurus nanti.

Bahayanya: kasir sedang menghitung kembalian Rp 9.900, baru menulis "9" di kertas, lalu telepon berdering dan rekannya mengubah total belanja menjadi Rp 10.000. Kasir kembali dan menulis "900" di belakang "9". Hasilnya angka yang tidak pernah benar. Karena itu, saat menghitung kembalian, kasir **tidak mengangkat telepon dulu** sampai angkanya selesai ditulis. Itulah blok atomik.`,

  latihan: [
    'Dengan 16 MHz, hitung nilai OCR1A untuk interupsi 10 ms. Prescaler mana saja yang memberi bilangan bulat?',
    'Ubah ukuran antrean di contoh kode menjadi 8. Berapa kode yang dibuang untuk 6 tombol beruntun?',
    'Tulis fungsi yang membaca penghitung 16-bit dengan cara membaca dua kali sampai hasilnya sama, tanpa mematikan interupsi.',
    'Gambarkan alur game ular jika penangan tombol hanya memasukkan arah ke antrean. Kenapa bug arah berbalik hilang?',
    'Sebutkan tiga kejadian di sebuah mesin cuci yang cocok ditangani interupsi dan tiga yang cukup di-polling.'
  ],
  kunci: [
    {
      petunjuk: 'OCR = 16.000.000 × 0,01 / prescaler − 1. Yang harus dipenuhi: bulat, dan paling besar 65.535.',
      bahasa: 'c',
      kode: `#include <stdio.h>
int main(void) {
    int pres[] = {1, 8, 64, 256, 1024};
    for (int i = 0; i < 5; i++) {
        double x = 16e6 * 0.010 / pres[i];
        long ocr = (long)(x + 0.5) - 1;
        double nyata = (ocr + 1.0) * pres[i] / 16e6 * 1000;
        printf("prescaler %4d: %9.2f detak  ->  ", pres[i], x);
        if (ocr > 65535) printf("tidak muat di 16 bit\\n");
        else printf("OCR1A = %-6ld periode %.4f ms%s\\n", ocr, nyata, x == (long)x ? "  tepat" : "");
    }
    return 0;
}`,
      keluaran: `prescaler    1: 160000.00 detak  ->  tidak muat di 16 bit
prescaler    8:  20000.00 detak  ->  OCR1A = 19999  periode 10.0000 ms  tepat
prescaler   64:   2500.00 detak  ->  OCR1A = 2499   periode 10.0000 ms  tepat
prescaler  256:    625.00 detak  ->  OCR1A = 624    periode 10.0000 ms  tepat
prescaler 1024:    156.25 detak  ->  OCR1A = 155    periode 9.9840 ms`,
      catatan: `**Yang bulat dan muat:** prescaler 8 (19.999), 64 (2.499), dan 256 (624). Prescaler 1 bulat, tetapi 159.999 tidak muat di timer 16 bit.

**Pilih yang terkecil yang muat,** yaitu 8. Makin kecil prescalernya, makin halus waktu yang bisa diukur dengan timer yang sama.

**Kenapa dikurangi satu:** timer menghitung dari 0. Sepuluh detak berarti 0 sampai 9.

Prescaler 1024 meleset sekitar 0,16%. Untuk jam dinding itu lebih dari dua menit per hari.`
    },
    {
      petunjuk: 'Antrean melingkar selalu menyisakan satu slot kosong. Berapa yang muat di ukuran 8?',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>
static int uji(int ukuran, int tombol) {
    uint8_t kepala = 0, ekor = 0; int buang = 0;
    for (int i = 0; i < tombol; i++) {
        uint8_t berikut = (uint8_t)((kepala + 1) & (ukuran - 1));
        if (berikut == ekor) { buang++; continue; }
        kepala = berikut;
    }
    return buang;
}
int main(void) {
    int u[] = {4, 8, 16, 6};
    for (int i = 0; i < 4; i++) printf("ukuran %2d: 6 tombol dibuang %d, 12 tombol dibuang %d\\n", u[i], uji(u[i], 6), uji(u[i], 12));
    return 0;
}`,
      keluaran: `ukuran  4: 6 tombol dibuang 3, 12 tombol dibuang 9
ukuran  8: 6 tombol dibuang 0, 12 tombol dibuang 5
ukuran 16: 6 tombol dibuang 0, 12 tombol dibuang 0
ukuran  6: 6 tombol dibuang 5, 12 tombol dibuang 11`,
      catatan: `**Nol yang dibuang.** Ukuran 8 memuat 7 kode.

**Baris terakhir adalah jebakan:** ukuran 6 bukan pangkat dua. Topengnya 5 (biner 101), sehingga indeks 1 + 1 = 2 berubah menjadi 0, dan antreannya kacau. Operasi \`&\` hanya sama dengan sisa bagi kalau ukurannya pangkat dua.

**Kenapa satu slot dikosongkan:** kalau semuanya diisi, \`kepala == ekor\` berarti penuh **dan** kosong sekaligus.`
    },
    {
      petunjuk: 'Baca dua kali. Kalau hasilnya berbeda, ada yang menyela, jadi ulangi.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>
static volatile uint16_t detak;
static int bacaan, sela_di;                                  /* bacaan byte ke berapa yang akan disela */

static uint8_t byte_ke(int n) {                              /* CPU 8-bit: satu byte setiap kali */
    uint8_t v = (uint8_t)(detak >> (8 * n));
    if (++bacaan == sela_di) detak++;                        /* tiruan ISR yang datang setelah byte ini */
    return v;
}
static uint16_t sekali(void) { uint8_t lo = byte_ke(0); return (uint16_t)(lo | (byte_ke(1) << 8)); }
static uint16_t aman(void) {
    uint16_t a, b = sekali();
    do { a = b; b = sekali(); } while (a != b);
    return b;
}
int main(void) {
    for (sela_di = 0; sela_di <= 4; sela_di++) {
        detak = 0x00FF; bacaan = 0; uint16_t x = sekali();
        detak = 0x00FF; bacaan = 0; uint16_t y = aman();
        printf("disela setelah byte ke-%d: sekali baca %3u, baca sampai sama %3u (%d byte dibaca)\\n", sela_di, x, y, bacaan);
    }
    return 0;
}`,
      keluaran: `disela setelah byte ke-0: sekali baca 255, baca sampai sama 255 (4 byte dibaca)
disela setelah byte ke-1: sekali baca 511, baca sampai sama 256 (6 byte dibaca)
disela setelah byte ke-2: sekali baca 255, baca sampai sama 256 (6 byte dibaca)
disela setelah byte ke-3: sekali baca 255, baca sampai sama 256 (8 byte dibaca)
disela setelah byte ke-4: sekali baca 255, baca sampai sama 255 (4 byte dibaca)`,
      catatan: `Hasilnya selalu 255 atau 256. Angka 511 yang tidak pernah ada itu tidak muncul lagi.

**Kapan cara ini lebih baik daripada mematikan interupsi:** kalau ada interupsi lain yang tidak boleh tertunda sama sekali.

**Kapan ia tidak cocok:** kalau penghitungnya berubah lebih cepat daripada dua kali pembacaan, perulangannya bisa tidak pernah selesai. Untuk penghitung milidetik tidak masalah, karena satu pembacaan hanya beberapa mikrodetik.`
    },
    {
      petunjuk: 'Penangan tombol hanya mencatat. Siapa yang sekarang memutuskan arah, dan berapa kali per tik?',
      jawab: `**Alurnya:**

1. Tombol ditekan → penangan memasukkan arahnya ke antrean, lalu selesai
2. Tombol kedua ditekan → masuk juga, di belakang yang pertama
3. Tik datang → ambil **satu** arah dari antrean
4. Kalau arah itu berlawanan dengan arah **gerak terakhir**, abaikan
5. Gerakkan ular satu sel, lalu gambar

**Kenapa bugnya hilang:** arahnya hanya berubah di langkah 3, sekali per tik, dan setelah itu ular benar-benar bergerak. Tidak mungkin lagi ada dua perubahan arah tanpa gerakan di antaranya.

**Pola yang sama dengan ISR di mikrokontroler:** yang datang tiba-tiba hanya boleh **mencatat**. Yang memutuskan adalah program utama, pada waktu yang ia pilih sendiri.`
    },
    {
      petunjuk: 'Mana yang kalau terlambat 100 ms menjadi berbahaya atau hilang?',
      jawab: `**Interupsi:**

1. **Pintu terbuka** saat drum berputar. Motornya harus segera berhenti
2. **Pulsa sensor putaran motor.** Datangnya ratusan kali per detik, dan setiap pulsa harus terhitung
3. **Arus motor berlebih** karena macet

**Polling:**

1. **Suhu air.** Berubah perlahan. Dibaca sekali per detik sudah cukup
2. **Tombol pilihan program.** Dibaca setiap 10 ms, sekalian untuk debounce
3. **Tinggi air**, setiap setengah detik

**Pertanyaan yang memisahkan keduanya:** apakah kejadiannya bisa datang dan **pergi** di antara dua pemeriksaan? Pulsa bisa. Suhu tidak.

**Untuk pintu, jangan bersandar pada program saja.** Saklar pintunya juga memutus listrik motornya secara langsung. Kalau mikrokontrolernya macet, interupsi tidak menolong siapa pun.`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-penjadwalan',
  judul: 'Super Loop, Penjadwal & RTOS',
  kategori: 'tertanam',
  tag: ['super loop', 'millis', 'penjadwal kooperatif', 'RTOS', 'rate-monotonic', 'inversi prioritas', 'watchdog'],
  ringkas: 'Satu inti CPU harus mengurus banyak tugas yang punya tenggat; caranya bisa sesederhana loop tanpa delay, atau sistem operasi waktu nyata dengan prioritas, dan masing-masing punya jebakan sendiri.',

  fungsi: `**Membagi waktu satu CPU kecil untuk banyak tugas sambil memastikan setiap tugas selesai sebelum tenggatnya.**

Terpakai di:

- **Alat sederhana** — termostat, lampu otomatis: cukup satu loop tanpa delay
- **Alat dengan banyak tugas** — drone, printer 3D, mesin EDC: penjadwal atau RTOS seperti FreeRTOS dan Zephyr
- **Sistem keselamatan** — rem, alat medis, kendali industri: tenggat yang terlewat berarti kegagalan
- **Pemulihan otomatis** — watchdog yang mereset alat saat program macet

Pertanyaan utamanya bukan "seberapa cepat?", melainkan "apakah **setiap** tugas pasti selesai tepat waktu, bahkan di kondisi terburuk?"`,

  feynman: {
    inti: `Bayangkan **satu orang tua** yang harus menyuapi bayi, mengaduk sup, dan mengangkat jemuran sebelum hujan.

Cara paling naif: suapi bayi, lalu **tunggu 10 menit** sambil diam, lalu aduk sup, lalu tunggu lagi. Selama menunggu, tidak ada yang dikerjakan. Kalau hujan turun saat menunggu, jemuran basah. Itulah program dengan \`delay()\`.

Cara yang lebih baik: terus berkeliling dan **melirik jam**. "Sudah 10 menit sejak menyuapi? Suapi lagi. Sudah 2 menit sejak mengaduk? Aduk." Tidak ada yang menunggu diam. Itulah **penjadwal non-blok**.

Kalau tugasnya makin banyak dan ada yang sangat mendesak, kita butuh **aturan prioritas**: bayi menangis didahulukan dari sup. Itulah **RTOS**. Tetapi aturan prioritas punya jebakan. Kalau bayi butuh sendok yang sedang dipakai mengaduk sup, sementara orang itu terus disela tugas lain, bayi menunggu lama sekali. Itulah **inversi prioritas**.`,
    istilah: [
      { awam: 'menunggu sambil diam', teknis: 'blocking delay' },
      { awam: 'berkeliling sambil melirik jam', teknis: 'penjadwal non-blok / kooperatif' },
      { awam: 'sistem operasi kecil dengan aturan prioritas', teknis: 'RTOS (Real-Time Operating System)' },
      { awam: 'yang penting tertahan oleh yang kurang penting', teknis: 'inversi prioritas' },
      { awam: 'alarm yang mereset kalau tidak disentuh', teknis: 'watchdog timer' }
    ],
    uji: [
      'Kenapa satu delay(500) bisa membuat tombol baru terbaca setengah detik kemudian?',
      'Kenapa now - last >= interval tetap benar walaupun millis() meluap, sedangkan now >= last + interval tidak?',
      'Bagaimana tugas berprioritas tengah bisa membuat tugas berprioritas tertinggi menunggu lama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah program ber-delay menjadi penjadwal non-blok, menguji apakah sekumpulan tugas berkala pasti tepat waktu, dan mengenali kebutuhan pewarisan prioritas dan watchdog.',
    alat: ['gcc untuk simulasi', 'Opsional: Arduino Uno atau ESP32 dengan FreeRTOS'],
    langkah: [
      { judul: 'Buang semua delay panjang',
        isi: `Setiap tugas berkala menyimpan waktu terakhir dijalankan. Di loop utama, jalankan tugas hanya kalau \`millis() - terakhir >= interval\`. Tidak ada tugas yang boleh menunggu.` },
      { judul: 'Pecah tugas panjang',
        isi: `Penjadwal kooperatif hanya bekerja kalau setiap tugas cepat kembali. Tugas panjang dipecah menjadi langkah-langkah kecil dengan mesin keadaan (state machine).` },
      { judul: 'Daftarkan waktu eksekusi dan periode',
        isi: `Untuk setiap tugas, ukur waktu eksekusi terburuk (C) dan periodenya (T). Jumlahkan utilisasi U = jumlah C/T. Kalau U lebih dari 1, mustahil semua tepat waktu.` },
      { judul: 'Uji dengan analisis waktu respons',
        isi: `Batas Liu-Layland hanya syarat cukup. Kalau U melewatinya, hitung waktu respons terburuk setiap tugas: C sendiri ditambah gangguan dari semua tugas berprioritas lebih tinggi, diulang sampai nilainya tetap.` },
      { judul: 'Pasang pengaman',
        isi: `Pakai mutex dengan pewarisan prioritas untuk sumber daya bersama. Aktifkan watchdog, dan "beri makan" watchdog hanya dari titik yang membuktikan semua tugas penting masih berjalan.` }
    ],
    cek: [
      'Tidak ada delay panjang di loop utama',
      'Perbandingan waktu memakai pengurangan unsigned, bukan penjumlahan',
      'Setiap tugas berkala punya C dan T yang terukur, dan waktu respons terburuknya di bawah tenggat',
      'Watchdog aktif dan tidak diberi makan dari dalam interupsi timer'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — membagi waktu satu CPU',

  konsep: `
**Tiga tingkat arsitektur perangkat lunak**

| Arsitektur | Cara kerja | Cocok untuk |
|---|---|---|
| Super loop dengan delay | tugas dijalankan berurutan, menunggu dengan delay | demo dan alat dengan satu tugas |
| Penjadwal non-blok (kooperatif) | loop cepat, tiap tugas dicek apakah sudah waktunya | sebagian besar alat sederhana |
| RTOS preemptif | tugas punya prioritas, yang lebih penting bisa menyela | banyak tugas dengan tenggat berbeda |

Di penjadwal kooperatif, satu tugas yang lambat menahan semua tugas lain. Di RTOS, tugas berprioritas tinggi langsung menyela, tetapi muncul masalah baru: data bersama, deadlock, dan inversi prioritas.

**millis() dan luapan**

\`millis()\` di Arduino adalah penghitung 32-bit dalam milidetik. Setelah sekitar 49,7 hari ia kembali ke 0. Perbandingan \`millis() - terakhir >= interval\` tetap benar karena pengurangan unsigned ikut "membungkus". Perbandingan \`millis() >= terakhir + interval\` salah, karena penjumlahannya meluap lebih dulu. Bug ini hanya muncul setelah alat menyala 49 hari, jadi hampir tidak pernah tertangkap saat pengujian.

**Waktu nyata keras dan lunak**

- **Keras (hard)** — tenggat terlewat berarti gagal. Contoh: pemicu airbag, kendali motor.
- **Lunak (soft)** — tenggat terlewat menurunkan mutu. Contoh: pemutar audio yang tersendat.

Yang dikejar adalah **kepastian**, bukan kecepatan rata-rata. Tugas yang rata-ratanya 1 ms tetapi sesekali 50 ms tetap gagal kalau tenggatnya 10 ms.

**Penjadwalan rate-monotonic (RM)**

Tugas dengan periode lebih pendek diberi prioritas lebih tinggi. Liu dan Layland (1973) membuktikan bahwa n tugas pasti tepat waktu kalau utilisasi total U tidak melebihi n(2^(1/n) - 1): 0,828 untuk dua tugas, 0,780 untuk tiga tugas, dan mendekati 0,693 untuk banyak tugas. Melewati batas itu belum tentu gagal. Untuk memastikan, hitung **waktu respons terburuk** setiap tugas.

**Inversi prioritas dan pewarisan prioritas**

Tugas rendah L memegang mutex. Tugas tinggi H butuh mutex yang sama dan harus menunggu. Lalu tugas tengah M, yang tidak butuh mutex, menyela L. Akibatnya H tertahan oleh M, padahal M kurang penting. Solusinya **pewarisan prioritas**: selama L memegang mutex yang ditunggu H, L dinaikkan sementara ke prioritas H sehingga M tidak bisa menyelanya.

Kasus terkenalnya wahana Mars Pathfinder (1997). Wahana itu berulang kali mereset diri di permukaan Mars karena inversi prioritas di sistem operasi VxWorks. Perbaikannya dikirim dari Bumi: menyalakan opsi pewarisan prioritas pada mutex yang bermasalah.

**Watchdog**

Watchdog adalah timer perangkat keras yang mereset chip kalau tidak "diberi makan" dalam selang waktu tertentu. Program yang sehat memberi makan watchdog secara berkala. Program yang macet karena deadlock atau loop tak berujung berhenti memberi makan, lalu direset otomatis.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* Penjadwal non-blok: tidak ada yang menunggu */
uint32_t t_led = 0, t_sensor = 0;

void loop(void) {
    uint32_t kini = millis();
    if (kini - t_led >= 500)    { t_led = kini;    balik_led(); }
    if (kini - t_sensor >= 100) { t_sensor = kini; baca_sensor(); }
    cek_tombol();                       /* dicek setiap putaran */
    wdt_reset();                        /* watchdog: "saya masih hidup" */
}

/* Uji waktu respons (tugas urut prioritas, i = 0 tertinggi)
 *   R_i = C_i + jumlah_{j lebih tinggi} ceil(R_i / T_j) * C_j
 * ulangi sampai R_i tetap; tepat waktu jika R_i <= T_i     */`,
      penjelasan: `
Contoh kode mensimulasikan waktu per milidetik.

**Bagian 1**: program ber-\`delay(500)\` baru mengecek tombol lagi setelah 520 ms, jadi tombol yang ditekan di ms 1 baru terbaca 519 ms kemudian. Penjadwal non-blok mengeceknya setiap milidetik. Keterlambatan terburuknya 20 ms, yaitu saat tombol ditekan tepat ketika sensor sedang dibaca.

**Bagian 2**: penghitung terakhir dicatat 296 ms sebelum \`millis()\` meluap. Saat baru 100 ms berlalu, cara yang salah sudah menjalankan tugas, karena \`terakhir + 500\` meluap menjadi 204 dan \`kini\` masih bernilai besar. Cara yang benar menunggu sampai selisihnya genap 500.

**Bagian 3**: tiga tugas dengan utilisasi 0,833 melewati batas Liu-Layland 0,780, tetapi analisis waktu respons menunjukkan semuanya aman. Tugas tampilan paling lama selesai dalam 10 dari 12 ms. Sebaliknya, dua tugas dengan utilisasi 0,971 (di bawah 1) **gagal**: tugas radio butuh 8 ms padahal periodenya 7 ms. Utilisasi di bawah 100% tidak menjamin tepat waktu di bawah RM.

**Bagian 4**: tugas H menunggu 34 ms tanpa pewarisan prioritas, karena tugas M yang butuh 30 ms terus menyela L. Dengan pewarisan, H hanya menunggu 4 ms, yaitu sisa waktu L memegang mutex.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
 * Super loop, penjadwal non-blok, luapan millis(),
 * uji jadwal rate-monotonic, dan inversi prioritas.
 * Waktu disimulasikan per milidetik.
 * ============================================ */
#include <stdio.h>
#include <stdint.h>
#include <math.h>

/* ---------- 1. delay() vs penjadwal non-blok ---------- */
/* Tugas: kedip LED tiap 500 ms, baca sensor tiap 100 ms
 * (makan 20 ms), cek tombol. Tombol ditekan di ms 'tekan'.
 * Hasil: berapa ms sampai tombol pertama kali dicek. */
static int latensi_delay(int tekan) {
    int t = 0;
    for (;;) {
        if (t >= tekan) return t - tekan;     /* cek tombol */
        t += 500;                             /* delay(500) untuk LED */
        t += 20;                              /* baca sensor */
    }
}

static int latensi_nonblok(int tekan) {
    uint32_t led = 0, sensor = 0;
    for (uint32_t t = 0; ; t++) {             /* loop tiap 1 ms */
        if (t - led >= 500) led = t;          /* LED: cuma ganti pin */
        if (t - sensor >= 100) { sensor = t; t += 20; }
        if (t >= (uint32_t)tekan) return (int)(t - tekan);
    }
}

/* ---------- 3. rate-monotonic ---------- */
typedef struct { const char *nama; int C, T; } Tugas;

static void uji_rm(const Tugas *ts, int n) {
    double U = 0;
    for (int i = 0; i < n; i++) U += (double)ts[i].C / ts[i].T;
    double batas = n * (pow(2.0, 1.0 / n) - 1);
    printf("  U = %.3f, batas Liu-Layland n=%d: %.3f -> %s\n", U, n,
           batas, U <= batas ? "pasti lolos" : "belum pasti");
    for (int i = 0; i < n; i++) {            /* urut prioritas = T */
        int R = ts[i].C, lama = 0;
        while (R != lama && R <= ts[i].T) {
            lama = R;
            R = ts[i].C;
            for (int j = 0; j < i; j++)
                R += (int)ceil((double)lama / ts[j].T) * ts[j].C;
        }
        printf("  %-7s C=%d T=%2d respons terburuk %2d -> %s\n",
               ts[i].nama, ts[i].C, ts[i].T, R,
               R <= ts[i].T ? "aman" : "TERLAMBAT");
    }
}

/* ---------- 4. inversi prioritas ---------- */
/* L memegang mutex 4 ms lagi saat H butuh mutex di t=0.
 * M (prioritas tengah) siap di t=1 dan butuh 30 ms CPU. */
static int tunggu_H(int warisan) {
    int sisa_L = 4, sisa_M = 30, t = 0;
    while (sisa_L > 0) {
        int m_siap = (t >= 1 && sisa_M > 0);
        if (m_siap && !warisan) sisa_M--;     /* M menyalip L */
        else sisa_L--;                        /* L (mewarisi prio H) */
        t++;
    }
    return t;                                 /* H baru dapat mutex */
}

int main(void) {
    printf("1) Latensi tombol (ms) sampai pertama dicek\n");
    printf("  ditekan di ms | delay(500) | penjadwal non-blok\n");
    int tekan[] = {1, 260, 519, 1100};
    int maks_d = 0, maks_n = 0;
    for (int i = 0; i < 4; i++) {
        int a = latensi_delay(tekan[i]), b = latensi_nonblok(tekan[i]);
        printf("  %13d | %10d | %d\n", tekan[i], a, b);
    }
    for (int t = 0; t < 2000; t++) {
        int a = latensi_delay(t), b = latensi_nonblok(t);
        if (a > maks_d) maks_d = a;
        if (b > maks_n) maks_n = b;
    }
    printf("  terburuk (0..2000 ms)      : %d ms vs %d ms\n",
           maks_d, maks_n);

    printf("\n2) millis() 32-bit meluap setelah %.1f hari\n",
           4294967296.0 / 1000 / 86400);
    /* terakhir dicatat 296 ms sebelum luap; interval 500 ms */
    uint32_t terakhir = 4294967000u;
    uint32_t kini[] = {4294967100u, 100u, 204u};
    printf("  benar: kini - terakhir >= 500\n");
    printf("  salah: kini >= terakhir + 500 (penjumlahan ikut meluap)\n");
    for (int i = 0; i < 3; i++) {
        uint32_t selisih = kini[i] - terakhir;
        int benar = selisih >= 500, salah = kini[i] >= terakhir + 500u;
        printf("  selisih %3lu ms -> cara benar: %-6s  cara salah: %s\n",
               (unsigned long)selisih,
               benar ? "jalan" : "tunggu", salah ? "jalan" : "tunggu");
    }

    printf("\n3) Rate-monotonic (prioritas tertinggi = periode terpendek)\n");
    Tugas a[] = {{"tombol", 1, 4}, {"sensor", 2, 6}, {"tampil", 3, 12}};
    uji_rm(a, 3);
    printf("  dua tugas lain, U < 1:\n");
    Tugas b[] = {{"motor", 2, 5}, {"radio", 4, 7}};
    uji_rm(b, 2);

    printf("\n4) Inversi prioritas\n");
    printf("  tanpa pewarisan prioritas: H menunggu %d ms\n", tunggu_H(0));
    printf("  dengan pewarisan         : H menunggu %d ms\n", tunggu_H(1));
    return 0;
}`
  },

  output: `1) Latensi tombol (ms) sampai pertama dicek
  ditekan di ms | delay(500) | penjadwal non-blok
              1 |        519 | 0
            260 |        260 | 0
            519 |          1 | 1
           1100 |        460 | 20
  terburuk (0..2000 ms)      : 519 ms vs 20 ms

2) millis() 32-bit meluap setelah 49.7 hari
  benar: kini - terakhir >= 500
  salah: kini >= terakhir + 500 (penjumlahan ikut meluap)
  selisih 100 ms -> cara benar: tunggu  cara salah: jalan
  selisih 396 ms -> cara benar: tunggu  cara salah: tunggu
  selisih 500 ms -> cara benar: jalan   cara salah: jalan

3) Rate-monotonic (prioritas tertinggi = periode terpendek)
  U = 0.833, batas Liu-Layland n=3: 0.780 -> belum pasti
  tombol  C=1 T= 4 respons terburuk  1 -> aman
  sensor  C=2 T= 6 respons terburuk  3 -> aman
  tampil  C=3 T=12 respons terburuk 10 -> aman
  dua tugas lain, U < 1:
  U = 0.971, batas Liu-Layland n=2: 0.828 -> belum pasti
  motor   C=2 T= 5 respons terburuk  2 -> aman
  radio   C=4 T= 7 respons terburuk  8 -> TERLAMBAT

4) Inversi prioritas
  tanpa pewarisan prioritas: H menunggu 34 ms
  dengan pewarisan         : H menunggu 4 ms`,

  proyek: [
    {
      nama: 'Program deadlock pthread (tugas Sistem Operasi)',
      isi: `Di program awal tugas ini, satu thread mengunci \`mutexA\` lalu \`mutexB\`, sedangkan thread lain mengunci \`mutexB\` lalu \`mutexA\`. Versi perbaikannya memakai **urutan kunci yang sama** di kedua thread, yaitu \`lock1\` lalu \`lock2\`. Masalah dan perbaikan yang persis sama berlaku di RTOS, karena tugas RTOS juga memakai mutex.

Dua hal dari percobaan ulang tugas ini relevan untuk sistem tertanam:

- **Program awal dihentikan paksa setelah 5 detik** karena macet. Itu sebenarnya **watchdog manual**. Di alat yang berdiri sendiri tidak ada orang yang menekan Ctrl+C, jadi watchdog perangkat keras yang melakukannya. Watchdog tidak memperbaiki deadlock, tetapi membuat alat pulih sendiri dan bisa mencatat bahwa reset terjadi.
- **Versi perbaikan dengan \`sleep(1)\` butuh 2,1 detik**, karena thread kedua menunggu thread pertama melepas kunci. Di RTOS, waktu menunggu kunci ini termasuk dalam waktu respons terburuk. Kalau thread kedua punya tenggat 1 detik, perbaikan yang "benar" itu tetap gagal memenuhi tenggat.`
    },
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Game ular memakai pola penjadwal non-blok tanpa disadari. \`javax.swing.Timer\` memanggil \`actionPerformed\` setiap 200 ms, dan di antara dua panggilan itu thread Swing bebas melayani tombol dan menggambar ulang layar. Tidak ada \`Thread.sleep\` yang membekukan game.

Bayangkan kalau gerakan ular ditulis sebagai loop dengan \`Thread.sleep(200)\` di thread Swing. Selama tidur, tombol tidak terbaca dan layar tidak tergambar ulang. Ini persis masalah \`delay()\` di bagian 1 contoh kode, hanya saja di laptop. Pelajarannya sama di kedua dunia: jangan pernah membuat satu-satunya pelayan menunggu diam.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai delay() untuk mengatur waktu beberapa tugas.',
      kenapa: 'Selama delay, CPU tidak mengerjakan apa pun. Tombol dan sensor lain terlambat ratusan milidetik.',
      benar: 'Pakai penjadwal non-blok berbasis millis() atau timer.'
    },
    {
      salah: 'Membandingkan waktu dengan kini >= terakhir + interval.',
      kenapa: 'Penjumlahan meluap mendekati 49,7 hari, sehingga tugas berjalan terlalu cepat atau macet.',
      benar: 'Pakai kini - terakhir >= interval dengan tipe unsigned yang sama.'
    },
    {
      salah: 'Menganggap utilisasi di bawah 100% berarti semua tugas tepat waktu.',
      kenapa: 'Di bawah rate-monotonic, dua tugas dengan utilisasi 0,971 sudah bisa melewati tenggat.',
      benar: 'Hitung waktu respons terburuk setiap tugas, atau pakai batas Liu-Layland sebagai syarat aman.'
    },
    {
      salah: 'Memakai mutex tanpa pewarisan prioritas di RTOS.',
      kenapa: 'Tugas tengah bisa menahan tugas tertinggi tanpa batas waktu yang jelas.',
      benar: 'Aktifkan pewarisan prioritas (di FreeRTOS, mutex sudah memilikinya) dan pegang mutex sesingkat mungkin.'
    },
    {
      salah: 'Memberi makan watchdog dari interupsi timer.',
      kenapa: 'Interupsi timer tetap berjalan walaupun program utama macet, jadi watchdog tidak pernah mereset.',
      benar: 'Beri makan watchdog dari loop utama, setelah memeriksa bahwa tugas-tugas penting masih maju.'
    }
  ],

  analogi: `Bayangkan **satu pelayan** di warung makan dengan lima meja.

Pelayan yang memakai **delay** mengantar makanan ke meja 1, lalu berdiri di sana lima menit menunggu tamu selesai makan. Meja lain melambai-lambai tanpa dilayani.

Pelayan yang memakai **penjadwal non-blok** terus berkeliling. Di setiap meja ia hanya bertanya "sudah waktunya?", lalu langsung pindah.

Warung yang lebih besar memakai **RTOS**: pesanan ojek online yang tenggatnya ketat didahulukan. Tetapi kalau pesanan ojek menunggu satu-satunya wajan yang sedang dipakai pesanan biasa, sementara pelayan terus disela urusan lain, pesanan yang paling mendesak justru paling lama. Solusinya, siapa pun yang sedang memakai wajan itu **ikut didahulukan** sampai wajannya dilepas. Itulah **pewarisan prioritas**.

Pemilik warung memasang **bel di dapur** yang harus ditekan pelayan setiap beberapa menit. Kalau bel tidak ditekan, pemilik datang dan mengatur ulang semuanya. Itulah **watchdog**.`,

  latihan: [
    'Ubah program ber-delay yang mengedipkan dua LED dengan periode 300 ms dan 700 ms menjadi penjadwal non-blok.',
    'Tiga tugas punya (C, T) = (1, 5), (2, 8), (3, 20). Hitung utilisasinya, bandingkan dengan batas Liu-Layland, lalu hitung waktu respons terburuk setiap tugas.',
    'Dua tugas (C, T) = (2, 5) dan (4, 7) gagal di RM. Apakah mereka lolos kalau prioritasnya dibalik? Hitung.',
    'Kenapa bug luapan millis() hampir tidak pernah tertangkap saat pengujian? Bagaimana cara mengujinya tanpa menunggu 49 hari?',
    'Rancang aturan kapan watchdog boleh diberi makan di sebuah alat yang punya tiga tugas: baca sensor, kirim data, dan perbarui layar.'
  ],
  kunci: [
    {
      petunjuk: 'Periode 300 ms berarti menyala 150 dan mati 150. Setiap LED butuh catatan waktunya sendiri.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>

typedef struct { uint32_t terakhir, jeda; int nyala; void (*kerja)(int); } Tugas;
static uint32_t sekarang;                                  /* pengganti millis() */
static void led_a(int n) { printf("%4u ms  A %s\\n", (unsigned)sekarang, n ? "nyala" : "mati"); }
static void led_b(int n) { printf("%4u ms            B %s\\n", (unsigned)sekarang, n ? "nyala" : "mati"); }

int main(void) {
    Tugas t[] = {{0, 150, 0, led_a}, {0, 350, 0, led_b}};
    for (sekarang = 0; sekarang <= 1050; sekarang++)       /* loop() di Arduino */
        for (int i = 0; i < 2; i++)
            if (sekarang - t[i].terakhir >= t[i].jeda) {
                t[i].terakhir += t[i].jeda;
                t[i].nyala = !t[i].nyala;
                t[i].kerja(t[i].nyala);
            }
    return 0;
}`,
      keluaran: ` 150 ms  A nyala
 300 ms  A mati
 350 ms            B nyala
 450 ms  A nyala
 600 ms  A mati
 700 ms            B mati
 750 ms  A nyala
 900 ms  A mati
1050 ms  A nyala
1050 ms            B nyala`,
      catatan: `**Kenapa versi \`delay()\` sulit:** kedua LED harus berganti di waktu yang berbeda, dan \`delay()\` hanya bisa menunggu satu hal. Kamu harus menghitung sendiri semua jeda gabungannya: 150, 150, 50, 100, dan seterusnya.

**\`terakhir += jeda\`, bukan \`terakhir = sekarang\`.** Kalau loopnya terlambat 3 ms, cara kedua ikut menggeser semua kedipan berikutnya. Cara pertama tetap pada jadwal aslinya.

Menambah LED ketiga hanya butuh satu baris di tabelnya.`
    },
    {
      petunjuk: 'R = C sendiri + semua gangguan dari tugas yang lebih penting. Ulangi sampai angkanya tidak berubah.',
      jawab: `**Utilisasi:** 1/5 + 2/8 + 3/20 = 0,20 + 0,25 + 0,15 = **0,60**

**Batas Liu-Layland** untuk tiga tugas: 3 × (2^(1/3) − 1) = **0,780**. Karena 0,60 di bawahnya, ketiganya **pasti** tepat waktu.

**Waktu respons terburuk tugas ketiga:**

| Putaran | Perhitungan | R |
|---|---|---|
| 0 | hanya dirinya sendiri | 3 |
| 1 | 3 + 1×1 + 1×2 | 6 |
| 2 | 3 + 2×1 + 1×2 | 7 |
| 3 | 3 + 2×1 + 1×2 | 7, berhenti |`,
      bahasa: 'c',
      kode: `#include <stdio.h>
int main(void) {
    int C[] = {1, 2, 3}, T[] = {5, 8, 20};
    for (int i = 0; i < 3; i++) {
        int R = C[i], lama = 0;
        while (R != lama && R <= T[i]) {
            lama = R; R = C[i];
            for (int j = 0; j < i; j++) R += (lama + T[j] - 1) / T[j] * C[j];
        }
        printf("(%d, %2d) respons terburuk %d, tenggat %2d, sisa %2d\\n", C[i], T[i], R, T[i], T[i] - R);
    }
    return 0;
}`,
      keluaran: `(1,  5) respons terburuk 1, tenggat  5, sisa  4
(2,  8) respons terburuk 3, tenggat  8, sisa  5
(3, 20) respons terburuk 7, tenggat 20, sisa 13`,
      catatan: '**Sisanya besar.** Tugas ketiga selesai di 7 dari tenggat 20, jadi masih ada ruang untuk satu tugas lagi yang lebih jarang.'
    },
    {
      petunjuk: 'Kalau radio yang diutamakan, berapa lama motor bisa tertahan sebelum mulai bekerja?',
      jawab: `**Dibalik, radio lebih penting:**

- Radio: R = **4**, tenggat 7. Aman
- Motor: 2 + 1 × 4 = **6**, tenggat 5. **Terlambat**

Jadi tidak lolos juga. Kedua urutan prioritas tetap gagal, dan memang begitu seharusnya: kalau tenggatnya sama dengan periodenya, RM adalah urutan **terbaik** di antara semua prioritas tetap. Kalau RM gagal, yang lain juga gagal.

**Yang bisa menolong: prioritas yang berubah-ubah.** Setiap saat, kerjakan tugas yang tenggatnya paling dekat (**EDF**). Syaratnya hanya U ≤ 1, dan di sini U = 0,971.`,
      bahasa: 'c',
      kode: `#include <stdio.h>
static int jalan(int cara) {                       /* 0: motor dulu, 1: radio dulu, 2: tenggat terdekat */
    int C[] = {2, 4}, T[] = {5, 7}, sisa[] = {0, 0}, tenggat[] = {0, 0}, telat = 0;
    for (int t = 0; t < 35; t++) {
        for (int i = 0; i < 2; i++) if (t % T[i] == 0) { if (sisa[i] > 0) telat++; sisa[i] = C[i]; tenggat[i] = t + T[i]; }
        int p = cara == 0 ? 0 : cara == 1 ? 1 : tenggat[0] <= tenggat[1] ? 0 : 1;
        if (sisa[p] == 0) p = 1 - p;
        if (sisa[p] > 0) sisa[p]--;
    }
    return telat + (sisa[0] > 0) + (sisa[1] > 0);
}
int main(void) {
    const char *n[] = {"motor dulu (RM)", "radio dulu", "tenggat terdekat (EDF)"};
    for (int c = 0; c < 3; c++) printf("%-24s tenggat terlewat %d kali dalam 35 ms\\n", n[c], jalan(c));
    return 0;
}`,
      keluaran: `motor dulu (RM)          tenggat terlewat 1 kali dalam 35 ms
radio dulu               tenggat terlewat 2 kali dalam 35 ms
tenggat terdekat (EDF)   tenggat terlewat 0 kali dalam 35 ms`,
      catatan: '**Kenapa EDF tidak selalu dipakai:** kalau sistemnya kelebihan beban, sulit ditebak tugas mana yang terlambat. Dengan RM, yang dikorbankan selalu yang prioritasnya paling rendah.'
    },
    {
      petunjuk: 'Berapa lama alat uji biasanya menyala sebelum dimatikan lagi?',
      jawab: `**Kenapa tidak tertangkap:** penghitungnya baru kembali ke nol setelah **49,7 hari** menyala terus. Di meja kerja, alatnya diprogram ulang beberapa kali sehari, dan setiap kali itu penghitungnya mulai dari nol.

**Cara mengujinya tanpa menunggu:**

1. Jangan panggil \`millis()\` langsung. Bungkus dengan satu fungsi, misalnya \`waktu()\`
2. Saat pengujian, tambahkan nilai awal yang mendekati luapan:

\`uint32_t waktu(void) { return millis() + MULAI; }\`

Dengan \`MULAI = 4294957296\`, luapannya terjadi **10 detik** setelah alat dinyalakan.

**Yang diperiksa selama menit pertama:** apakah LED tetap berkedip teratur, dan apakah sensornya tetap dibaca. Dengan perbandingan yang salah, tugasnya bisa berjalan terus tanpa jeda, atau berhenti lama sekali.

**Jaga nilai itu tetap terpasang di semua alat uji.** Setiap kali dinyalakan, luapannya ikut teruji.`
    },
    {
      petunjuk: 'Kapan sebuah tugas dianggap sehat? Setiap tugas punya batas yang berbeda.',
      jawab: `**Aturannya:** watchdog hanya diberi makan kalau **semua** tugas melapor dalam batasnya masing-masing.

| Tugas | Berjalan setiap | Batas diam |
|---|---|---|
| Baca sensor | 1 detik | 3 detik |
| Perbarui layar | 0,5 detik | 3 detik |
| Kirim data | 60 detik | 150 detik |`,
      bahasa: 'c',
      kode: `#include <stdio.h>
int main(void) {
    int tiap[] = {1, 1, 60}, batas[] = {3, 3, 150}, lapor[] = {0, 0, 0}, wd = 0, sudah = 0;
    const char *nama[] = {"sensor", "layar", "kirim"};
    for (int t = 1; t < 1000; t++) {
        for (int i = 0; i < 3; i++)
            if (t % tiap[i] == 0 && !(i == 0 && t >= 200)) lapor[i] = t;      /* sensor macet mulai detik 200 */
        int macet = -1;
        for (int i = 0; i < 3; i++) if (t - lapor[i] > batas[i]) macet = i;
        if (macet < 0) wd = 0;
        else if (!sudah) { sudah = 1; printf("detik %d: %s diam, watchdog berhenti diberi makan\\n", t, nama[macet]); }
        if (++wd > 8) { printf("detik %d: alat menyala ulang\\n", t); break; }
    }
    return 0;
}`,
      keluaran: `detik 203: sensor diam, watchdog berhenti diberi makan
detik 210: alat menyala ulang`,
      catatan: `**Kesalahan yang paling sering:** memberi makan di dalam interupsi timer. Interupsinya tetap berjalan walaupun program utamanya macet, sehingga watchdog tidak pernah menolong.

**Mengirim data tidak boleh menunggu tanpa batas.** Kalau jaringannya putus, tugas itu tetap harus melapor "aku mencoba, dan gagal". Internet yang mati bukan alasan alatnya menyala ulang terus-menerus.

**Simpan sebabnya** di EEPROM sebelum menyala ulang. Tanpa itu kamu hanya tahu bahwa alatnya pernah mati.`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-sumber-daya',
  judul: 'Fixed-Point, Tabel Pencarian & Hemat Daya',
  kategori: 'tertanam',
  tag: ['fixed-point', 'Q8', 'lookup table', 'PROGMEM', 'interpolasi', 'sleep mode', 'duty cycle', 'baterai'],
  ringkas: 'Program yang nyaman di laptop sering terlalu besar, terlalu lambat, atau terlalu boros untuk mikrokontroler; tekniknya adalah mengganti float dengan bilangan bulat, menghitung lebih dulu ke dalam tabel, dan membiarkan chip tidur selama mungkin.',

  fungsi: `**Memindahkan algoritma dari laptop ke chip kecil tanpa kehilangan ketelitian yang penting, dan membuat alat bertahan berbulan-bulan dengan baterai.**

Terpakai di:

- **Kendali** — PID, fuzzy, dan filter yang harus dihitung ratusan kali per detik
- **Pengolahan sinyal** — audio, sensor gerak, filter digital di chip tanpa unit floating-point
- **Alat bertenaga baterai** — sensor IoT, jam tangan, remote, pelacak
- **Produk massal** — chip yang lebih murah beberapa ratus rupiah berarti penghematan besar untuk sejuta unit

Keterampilannya adalah menimbang: ketelitian lawan memori, kecepatan lawan daya, dan kemudahan menulis lawan biaya perangkat keras.`,

  feynman: {
    inti: `Mikrokontroler kecil seperti **pedagang di pasar tanpa kalkulator**. Ada tiga trik supaya ia tetap cepat dan tepat.

**Hitung dengan bilangan bulat.** Daripada menghitung Rp 2,5 ribu, ia menghitung 2.500 rupiah. Chip 8-bit tidak punya unit desimal, jadi setiap operasi float dikerjakan perangkat lunak dan lambat. Dengan **fixed-point**, angka desimal disimpan sebagai bilangan bulat yang "diam-diam" dikali 256 atau 1.000.

**Tempel tabel harga.** Daripada menghitung ulang setiap kali pembeli bertanya, ia menempel **tabel jawaban** yang sudah dihitung di rumah. Menjawab berarti tinggal melihat tabel.

**Tidur saat sepi.** Penjaga toko yang tidur di antara pembeli dan bangun saat bel berbunyi jauh lebih tahan lama daripada yang terus berdiri. Chip yang tidur 98% waktunya bisa bertahan **berbulan-bulan** dengan baterai yang sama.`,
    istilah: [
      { awam: 'angka desimal disimpan sebagai bilangan bulat', teknis: 'fixed-point (format Q)' },
      { awam: 'tabel jawaban yang dihitung lebih dulu', teknis: 'lookup table (LUT)' },
      { awam: 'menebak di antara dua isi tabel', teknis: 'interpolasi linear' },
      { awam: 'chip tidur, bangun kalau ada perlu', teknis: 'sleep mode + wake-up interrupt' },
      { awam: 'bagian waktu chip terjaga', teknis: 'duty cycle' }
    ],
    uji: [
      'Kenapa tabel 5.041 byte tidak bisa ditaruh di SRAM Arduino Uno, tetapi bisa di flash?',
      'Kenapa tabel kasar dengan interpolasi bisa meleset sampai 5 detik pada kontroler fuzzy?',
      'Kalau chip hanya bangun 20 ms setiap detik, kenapa baterainya tahan jauh lebih lama dari 50 kali lipat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memindahkan algoritma berbasis float ke mikrokontroler dengan tabel atau fixed-point, mengukur galatnya, dan memperkirakan umur baterai dari pola tidur-bangun.',
    alat: ['gcc untuk simulasi', 'Implementasi asli algoritma sebagai acuan', 'Lembar data untuk arus aktif dan arus tidur'],
    langkah: [
      { judul: 'Jadikan versi laptop sebagai acuan',
        isi: `Tulis ulang algoritma dalam C dengan float, lalu pastikan hasilnya sama dengan implementasi aslinya pada beberapa kasus uji. Semua versi hemat berikutnya dibandingkan dengan acuan ini.` },
      { judul: 'Tentukan rentang dan ketelitian yang dibutuhkan',
        isi: `Masukan jumlah kendaraan 0 sampai 70 dan keluaran durasi dalam detik bulat sudah memberi batas alami. Ketelitian yang tidak terlihat oleh pengguna tidak perlu dikejar.` },
      { judul: 'Coba tabel penuh dulu',
        isi: `Kalau semua kemungkinan masukan bisa didaftar, hitung tabelnya sekali di laptop dan simpan di flash. Ukur ukurannya dan galat pembulatannya.` },
      { judul: 'Kalau tabel terlalu besar, kecilkan dengan hati-hati',
        isi: `Tabel kasar dengan interpolasi, atau perhitungan fixed-point, menghemat memori. Ukur galat maksimum di seluruh rentang masukan, bukan hanya di beberapa titik.` },
      { judul: 'Hitung anggaran daya',
        isi: `Arus rata-rata = (arus aktif x waktu aktif + arus tidur x waktu tidur) / periode. Umur baterai = kapasitas / arus rata-rata. Pakai angka dari lembar data dan ukur ulang di alat sungguhan.` }
    ],
    cek: [
      'Ada versi acuan yang hasilnya cocok dengan implementasi asli',
      'Galat maksimum versi hemat diukur di seluruh rentang masukan',
      'Tabel tetap disimpan di flash, bukan SRAM',
      'Perkiraan umur baterai memakai arus aktif dan arus tidur, bukan hanya arus aktif'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — berhemat tanpa salah',

  konsep: `
**Kenapa float mahal di mikrokontroler kecil**

ATmega328P tidak punya unit floating-point. Setiap penjumlahan atau perkalian \`float\` dijalankan oleh rutin perangkat lunak yang butuh puluhan sampai ratusan siklus jam, sedangkan penjumlahan bilangan bulat 8-bit hanya satu siklus. Rutin float itu juga menambah ukuran program di flash. Chip yang lebih besar, seperti seri ARM Cortex-M4F, punya unit float sendiri, jadi perhitungannya tidak semahal itu.

**Fixed-point**

Nilai pecahan disimpan sebagai bilangan bulat dengan skala tetap. Dalam format **Q8**, nilai 1,0 disimpan sebagai 256 dan 0,5 sebagai 128. Penjumlahan tetap biasa. Perkalian dua nilai Q8 menghasilkan skala 65.536, jadi hasilnya digeser kanan 8 bit. Hal yang perlu dijaga:

- **Luapan** — hasil antara perkalian butuh tipe yang lebih lebar, misalnya \`int32_t\`
- **Pembulatan** — tambahkan setengah pembagi sebelum membagi agar tidak selalu membulatkan ke bawah
- **Rentang** — pilih skala yang cukup teliti tetapi tidak meluap

**Tabel pencarian (lookup table)**

Kalau masukannya terbatas, jawaban untuk setiap masukan bisa dihitung lebih dulu. Menjawab tinggal membaca satu byte. Pertimbangannya:

| Pilihan | Memori | Kecepatan | Galat |
|---|---|---|---|
| hitung langsung dengan float | kecil | paling lambat | acuan |
| tabel penuh | besar | paling cepat | hanya pembulatan |
| tabel kasar + interpolasi | kecil | cepat | besar di dekat tekukan |
| fixed-point | kecil | sedang | kecil, perlu diukur |

Tabel kasar dengan interpolasi linear cocok untuk fungsi yang mulus seperti sinus. Fungsi yang punya **tekukan tajam** atau dataran, seperti keluaran kontroler fuzzy, bisa meleset jauh di antara dua titik tabel.

**Hemat daya**

Arus mikrokontroler sangat bergantung pada keadaannya. Aktif penuh bisa belasan miliampere, sedangkan tidur dalam (power-down) hanya mikroampere. Polanya: **tidur, bangun karena interupsi (timer atau tombol), kerjakan secepatnya, tidur lagi**. Matikan juga periferal yang tidak dipakai (ADC, LED indikator) dan turunkan frekuensi jam kalau memungkinkan.

Pada papan pengembangan seperti Arduino Uno, komponen lain di papan (regulator, chip USB, LED daya) tetap menarik arus walaupun mikrokontrolernya tidur. Untuk alat berbaterai sungguhan, biasanya dipakai chip saja atau papan yang dirancang hemat daya.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* Q8: 1.0 = 256 */
typedef int16_t q8_t;
#define Q8(x)        ((q8_t)((x) * 256))
#define Q8_KALI(a,b) ((q8_t)(((int32_t)(a) * (b) + 128) >> 8))

/* Tabel durasi hijau di flash, dibaca per byte */
#include <avr/pgmspace.h>
const uint8_t DURASI[71][71] PROGMEM = { /* dihasilkan di laptop */ };

uint8_t durasi_hijau(uint8_t utama, uint8_t simpang) {
    if (utama > 70) utama = 70;           /* sensor bisa melebihi */
    if (simpang > 70) simpang = 70;
    return pgm_read_byte(&DURASI[utama][simpang]);
}

/* Pola hemat daya: tidur sampai dibangunkan interupsi */
for (;;) {
    kerjakan_tugas();                     /* secepatnya */
    set_sleep_mode(SLEEP_MODE_PWR_DOWN);
    sleep_mode();                         /* bangun oleh WDT atau tombol */
}`,
      penjelasan: `
Contoh kode menulis ulang kontroler fuzzy lampu lalu lintas dari proyek Logika Fuzzy dalam C. Himpunan dan 9 aturannya sama, dan defuzzifikasinya meniru centroid skfuzzy.

**Bagian 1**: versi float memberi **59,82**, **17,52**, dan **35,00** detik untuk tiga kasus uji, sama persis dengan keluaran skfuzzy di laporan proyek. Satu keputusan butuh sekitar 1.342 operasi min, max, dan kali. Itu ringan untuk laptop, tetapi semuanya operasi float yang lambat di chip 8-bit.

**Bagian 2**: tabel penuh 71 x 71 berukuran 5.041 byte dengan galat pembulatan paling besar 0,50 detik. Tabel kasar setiap 5 kendaraan hanya 225 byte, tetapi interpolasinya meleset sampai **5,08 detik** di utama 17, simpang 48. Permukaan keluaran fuzzy ini punya dataran dan tekukan, sehingga garis lurus di antara dua titik tabel tidak mewakilinya.

**Bagian 3**: versi bilangan bulat dengan derajat Q8 (0 sampai 256) tidak memakai float sama sekali. Hasilnya paling jauh selisih 1 detik dari tabel, dan berbeda di 951 dari 5.041 kombinasi masukan.

**Bagian 4**: sensor membaca 85 kendaraan. Nilainya dipotong ke 70, dan tabel memberi 60 detik.

**Bagian 5** memakai angka arus contoh. Chip yang terus aktif pada 15 mA menghabiskan baterai 2.000 mAh dalam 5,6 hari. Kalau chip hanya bangun 20 ms setiap detik dan tidur pada 0,1 mA, arus rata-ratanya 0,398 mA dan baterai bertahan sekitar 209 hari.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
 * Memindahkan kontroler fuzzy Mamdani lampu lalu
 * lintas ke mikrokontroler: float -> tabel -> Q8,
 * lalu menghitung umur baterai dengan duty cycle.
 * Himpunan & 9 aturan sama dengan proyek skfuzzy.
 * ============================================ */
#include <stdio.h>
#include <stdint.h>
#include <math.h>
#include <stdlib.h>

static double tri(double x, double a, double b, double c) {
    if (x < a || x > c) return 0;
    if (x == b) return 1;
    return x < b ? (x - a) / (b - a) : (c - x) / (c - b);
}
static double maxd(double a, double b) { return a > b ? a : b; }
static double mind(double a, double b) { return a < b ? a : b; }

/* himpunan masukan: sepi, sedang, padat (0..70 kendaraan) */
static const double IN[3][3] = {{0, 0, 25}, {15, 32.5, 50}, {40, 70, 70}};
/* himpunan keluaran: cepat, normal, lama (10..70 detik) */
static const double OUT[3][3] = {{10, 10, 30}, {20, 35, 50}, {40, 70, 70}};
/* aturan[utama][simpang] -> 0 cepat, 1 normal, 2 lama */
static const int ATURAN[3][3] = {{0, 0, 0}, {1, 1, 0}, {2, 2, 1}};

/* centroid luas potongan-linear, seperti skfuzzy */
static double centroid(const double *x, const double *m, int n) {
    double mom = 0, luas = 0;
    for (int i = 1; i < n; i++) {
        double x1 = x[i-1], x2 = x[i], y1 = m[i-1], y2 = m[i], c, a;
        if (y1 == 0 && y2 == 0) continue;
        if (y1 == y2)      { c = (x1 + x2) / 2;           a = (x2-x1)*y1; }
        else if (y1 == 0)  { c = x1 + 2.0/3*(x2-x1);      a = (x2-x1)*y2/2; }
        else if (y2 == 0)  { c = x1 + 1.0/3*(x2-x1);      a = (x2-x1)*y1/2; }
        else { c = x1 + 2.0/3*(x2-x1)*(y2 + y1/2)/(y1+y2);
               a = (x2-x1)*(y1+y2)/2; }
        mom += c * a; luas += a;
    }
    return mom / luas;
}

static long operasi;                 /* min/max/kali yang dilakukan */

static double mamdani(double u, double s) {
    double mu[3], ms[3], x[61], agr[61];
    for (int k = 0; k < 3; k++) {
        mu[k] = tri(u, IN[k][0], IN[k][1], IN[k][2]);
        ms[k] = tri(s, IN[k][0], IN[k][1], IN[k][2]);
    }
    for (int i = 0; i < 61; i++) { x[i] = 10 + i; agr[i] = 0; }
    for (int a = 0; a < 3; a++)
        for (int b = 0; b < 3; b++) {
            double w = mind(mu[a], ms[b]);
            const double *o = OUT[ATURAN[a][b]];
            for (int i = 0; i < 61; i++) {
                agr[i] = maxd(agr[i], mind(w, tri(x[i], o[0], o[1], o[2])));
                operasi += 2;
            }
        }
    operasi += 61 * 4;                     /* kira-kira untuk centroid */
    return centroid(x, agr, 61);
}

/* versi bilangan bulat: derajat 0..256 (Q8), centroid diskret */
static int tri_q8(int x, int a, int b, int c) {   /* semua dalam x2 */
    if (x < a || x > c) return 0;
    if (x == b) return 256;
    return x < b ? (x - a) * 256 / (b - a) : (c - x) * 256 / (c - b);
}
static int mamdani_q8(int u, int s) {
    static const int I2[3][3] = {{0, 0, 50}, {30, 65, 100}, {80, 140, 140}};
    int mu[3], ms[3];
    for (int k = 0; k < 3; k++) {
        mu[k] = tri_q8(2*u, I2[k][0], I2[k][1], I2[k][2]);
        ms[k] = tri_q8(2*s, I2[k][0], I2[k][1], I2[k][2]);
    }
    int32_t num = 0, den = 0;
    for (int i = 0; i < 61; i++) {
        int xx = 10 + i, g = 0;
        for (int a = 0; a < 3; a++)
            for (int b = 0; b < 3; b++) {
                int w = mu[a] < ms[b] ? mu[a] : ms[b];
                const double *o = OUT[ATURAN[a][b]];
                int m = tri_q8(2*xx, (int)(2*o[0]), (int)(2*o[1]),
                               (int)(2*o[2]));
                int v = w < m ? w : m;
                if (v > g) g = v;
            }
        num += (int32_t)xx * g; den += g;
    }
    return den ? (int)((num + den / 2) / den) : 0;
}

static uint8_t TABEL[71][71];

int main(void) {
    printf("1) Versi float (sama dengan skfuzzy)\n");
    double kasus[3][2] = {{70, 30}, {40, 60}, {70, 50}};
    for (int i = 0; i < 3; i++) {
        operasi = 0;
        printf("  utama %2.0f, simpang %2.0f -> %.2f detik\n", kasus[i][0],
               kasus[i][1], mamdani(kasus[i][0], kasus[i][1]));
    }
    printf("  sekitar %ld operasi min/max/kali per keputusan\n", operasi);

    printf("\n2) Tabel 71 x 71 uint8_t, dihitung sekali di laptop\n");
    double galat_tabel = 0;
    for (int u = 0; u <= 70; u++)
        for (int s = 0; s <= 70; s++) {
            double d = mamdani(u, s);
            TABEL[u][s] = (uint8_t)lround(d);
            galat_tabel = maxd(galat_tabel, fabs(TABEL[u][s] - d));
        }
    printf("  ukuran %u byte, galat pembulatan maks %.2f detik\n",
           (unsigned)sizeof TABEL, galat_tabel);

    double galat_kasar = 0; int gu = 0, gs = 0;
    for (int u = 0; u <= 70; u++)
        for (int s = 0; s <= 70; s++) {
            int u0 = u / 5 * 5, s0 = s / 5 * 5;
            int u1 = u0 < 70 ? u0 + 5 : 70, s1 = s0 < 70 ? s0 + 5 : 70;
            double fu = (u - u0) / 5.0, fs = (s - s0) / 5.0;
            double v = (1-fu)*(1-fs)*TABEL[u0][s0] + fu*(1-fs)*TABEL[u1][s0]
                     + (1-fu)*fs*TABEL[u0][s1] + fu*fs*TABEL[u1][s1];
            double e = fabs(v - mamdani(u, s));
            if (e > galat_kasar) { galat_kasar = e; gu = u; gs = s; }
        }
    printf("  tabel kasar tiap 5 (15 x 15 = 225 byte) + interpolasi:\n");
    printf("  galat maks %.2f detik (di utama %d, simpang %d)\n",
           galat_kasar, gu, gs);

    printf("\n3) Tanpa float: derajat Q8 (0..256), integer saja\n");
    int galat_q8 = 0, beda = 0;
    for (int u = 0; u <= 70; u++)
        for (int s = 0; s <= 70; s++) {
            int e = abs(mamdani_q8(u, s) - TABEL[u][s]);
            if (e > galat_q8) galat_q8 = e;
            if (e) beda++;
        }
    printf("  selisih maks dengan tabel: %d detik, berbeda di %d dari"
           " 5041 sel\n", galat_q8, beda);

    printf("\n4) Sensor membaca 85 kendaraan\n");
    printf("  kode asli: menolak & minta input ulang (tak mungkin)\n");
    int baca = 85, u = baca > 70 ? 70 : baca;
    printf("  dipotong ke %d -> TABEL[%d][30] = %u detik\n", u, u,
           TABEL[u][30]);

    printf("\n5) Baterai 2000 mAh (angka arus hanya contoh)\n");
    double aktif = 15.0, tidur = 0.1;         /* mA */
    printf("  selalu aktif %.0f mA        : %.1f hari\n", aktif,
           2000 / aktif / 24);
    for (int ms = 200; ms >= 20; ms /= 10) {
        double rata = (aktif * ms + tidur * (1000 - ms)) / 1000;
        printf("  bangun %3d ms tiap detik  : rata %.3f mA -> %.0f hari\n",
               ms, rata, 2000 / rata / 24);
    }
    return 0;
}`
  },

  output: `1) Versi float (sama dengan skfuzzy)
  utama 70, simpang 30 -> 59.82 detik
  utama 40, simpang 60 -> 17.52 detik
  utama 70, simpang 50 -> 35.00 detik
  sekitar 1342 operasi min/max/kali per keputusan

2) Tabel 71 x 71 uint8_t, dihitung sekali di laptop
  ukuran 5041 byte, galat pembulatan maks 0.50 detik
  tabel kasar tiap 5 (15 x 15 = 225 byte) + interpolasi:
  galat maks 5.08 detik (di utama 17, simpang 48)

3) Tanpa float: derajat Q8 (0..256), integer saja
  selisih maks dengan tabel: 1 detik, berbeda di 951 dari 5041 sel

4) Sensor membaca 85 kendaraan
  kode asli: menolak & minta input ulang (tak mungkin)
  dipotong ke 70 -> TABEL[70][30] = 60 detik

5) Baterai 2000 mAh (angka arus hanya contoh)
  selalu aktif 15 mA        : 5.6 hari
  bangun 200 ms tiap detik  : rata 3.080 mA -> 27 hari
  bangun  20 ms tiap detik  : rata 0.398 mA -> 209 hari`,

  proyek: [
    {
      nama: 'Lampu lalu lintas adaptif dengan fuzzy Mamdani (proyek Logika Fuzzy)',
      isi: `Program aslinya memakai \`skfuzzy\` dan \`numpy\` di Python. Keduanya tidak bisa dibawa ke mikrokontroler pengendali lampu lalu lintas. Untuk catatan ini, kontrolernya ditulis ulang dalam C, dan hasilnya dicocokkan dengan laporan: 59,82, 17,52, dan 35,00 detik untuk ketiga kasus uji. Dari situ ada tiga cara membawanya ke chip:

| Cara | Memori | Galat terhadap float | Catatan |
|---|---|---|---|
| tabel penuh 71 x 71 di flash | 5.041 byte (15,6% flash Uno) | paling besar 0,5 detik | paling cepat, satu kali baca |
| tabel kasar tiap 5 + interpolasi | 225 byte | sampai 5,08 detik | terlalu meleset untuk lampu lalu lintas |
| hitung ulang dengan bilangan bulat Q8 | hampir tanpa tabel | paling jauh 1 detik dari tabel | lebih lambat, tanpa float |

Untuk kasus ini, **tabel penuh adalah pilihan terbaik**. Masukannya hanya 71 kemungkinan per jalur, keluarannya bilangan bulat detik, dan 5 KB masih muat di flash. Ketelitian 0,5 detik juga jauh di bawah yang bisa dirasakan pengendara.

Pemindahan ini juga memperlihatkan bahwa **masukan di luar 0 sampai 70 harus dipotong**, karena chip tidak bisa meminta sensor mengetik ulang. Selain itu, penghitungan aturan tidak perlu diulang setiap detik. Durasi hijau cukup ditentukan sekali di awal setiap siklus lampu, dan chip bisa tidur di sela-selanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyalin kode float dari laptop apa adanya ke chip 8-bit.',
      kenapa: 'Setiap operasi float diemulasikan perangkat lunak, sehingga lambat dan menambah ukuran program.',
      benar: 'Pakai tabel, fixed-point, atau pilih chip dengan unit floating-point kalau float memang dibutuhkan.'
    },
    {
      salah: 'Menguji versi hemat hanya di beberapa titik.',
      kenapa: 'Galat terbesar sering ada di titik yang tidak diuji, misalnya di dekat tekukan fungsi.',
      benar: 'Bandingkan dengan versi acuan di seluruh rentang masukan dan catat galat maksimumnya.'
    },
    {
      salah: 'Mengalikan dua nilai Q8 di tipe 16-bit.',
      kenapa: 'Hasil antara berskala 65.536 dan langsung meluap.',
      benar: 'Kalikan di int32_t, lalu geser kanan 8 bit dengan pembulatan.'
    },
    {
      salah: 'Menghitung umur baterai dari arus aktif saja.',
      kenapa: 'Alat berbaterai menghabiskan sebagian besar waktunya tidur. Arus tidur dan komponen lain di papan sering menentukan umurnya.',
      benar: 'Hitung arus rata-rata dari arus aktif, arus tidur, dan duty cycle, lalu ukur ulang di alat sungguhan.'
    },
    {
      salah: 'Membiarkan periferal menyala saat chip tidur.',
      kenapa: 'ADC, LED indikator, dan regulator tetap menarik arus dan bisa lebih boros daripada chip itu sendiri.',
      benar: 'Matikan periferal yang tidak dipakai sebelum tidur, dan pilih papan yang dirancang hemat daya.'
    }
  ],

  analogi: `Bayangkan **petugas loket parkir** yang harus menghitung tarif.

Petugas pertama menghitung setiap tarif dengan rumus rumit di kertas, termasuk pecahan jam. Lambat dan melelahkan. Itulah **float di chip kecil**.

Petugas kedua menempel **tabel tarif** di dinding: masuk jam sekian, keluar jam sekian, bayar sekian. Ia tinggal melihat. Kalau tabelnya terlalu besar untuk dinding, ia bisa menempel tabel per jam saja dan **menebak** di antaranya. Tetapi kalau tarif melonjak di jam tertentu, misalnya tarif menginap, tebakannya bisa sangat meleset. Itulah **tabel kasar dan interpolasi**.

Petugas ketiga **tidur di pos** dan baru bangun saat palang berbunyi. Ia bisa bertugas berbulan-bulan tanpa kelelahan. Itulah **hemat daya**.`,

  latihan: [
    'Ubah langkah tabel kasar di contoh kode menjadi tiap 2 kendaraan. Berapa ukurannya dan berapa galat maksimumnya?',
    'Tulis fungsi perkalian Q8 dan uji dengan 0,75 x 0,5. Berapa hasilnya dalam Q8 dan dalam desimal?',
    'Hitung umur baterai 1.000 mAh untuk alat yang aktif 5 mA selama 100 ms setiap menit dan tidur 10 mikroampere.',
    'Kenapa tabel kasar dengan interpolasi cocok untuk fungsi sinus, tetapi tidak cocok untuk kontroler fuzzy ini?',
    'Cari tahu chip apa yang punya unit floating-point. Kapan lebih masuk akal memilih chip itu daripada menulis ulang dengan fixed-point?'
  ],
  kunci: [
    {
      petunjuk: 'Dari 0 sampai 70 dengan langkah 2, ada berapa titik? Kuadratkan. Galatnya harus diukur, bukan ditebak.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <math.h>
static const double IN[3][3] = {{0, 0, 25}, {15, 32.5, 50}, {40, 70, 70}}, OUT[3][3] = {{10, 10, 30}, {20, 35, 50}, {40, 70, 70}};
static const int ATURAN[3][3] = {{0, 0, 0}, {1, 1, 0}, {2, 2, 1}};
static double tri(double x, const double *p) {
    if (x < p[0] || x > p[2]) return 0;
    if (x == p[1]) return 1;
    return x < p[1] ? (x - p[0]) / (p[1] - p[0]) : (p[2] - x) / (p[2] - p[1]);
}
static double mamdani(double u, double s) {
    double g[61] = {0}, mom = 0, luas = 0;
    for (int a = 0; a < 3; a++) for (int b = 0; b < 3; b++)
        for (int i = 0; i < 61; i++) g[i] = fmax(g[i], fmin(fmin(tri(u, IN[a]), tri(s, IN[b])), tri(10 + i, OUT[ATURAN[a][b]])));
    for (int i = 1; i < 61; i++) {                          /* luas dan momen setiap trapesium */
        double p = g[i - 1], q = g[i], x = 9 + i;
        luas += (p + q) / 2; mom += x * (p + q) / 2 + (p + 2 * q) / 6;
    }
    return mom / luas;
}
int main(void) {
    static double B[71][71]; int L[] = {10, 5, 2, 1};
    for (int u = 0; u <= 70; u++) for (int s = 0; s <= 70; s++) B[u][s] = mamdani(u, s);
    for (int k = 0; k < 4; k++) {
        int l = L[k], n = 70 / l + 1; double maks = 0;
        for (int u = 0; u <= 70; u++) for (int s = 0; s <= 70; s++) {
            int a = u / l * l, b = s / l * l, c = a < 70 ? a + l : 70, d = b < 70 ? b + l : 70;
            double x = (double)(u - a) / l, y = (double)(s - b) / l;
            double v = (1-x)*(1-y)*lround(B[a][b]) + x*(1-y)*lround(B[c][b]) + (1-x)*y*lround(B[a][d]) + x*y*lround(B[c][d]);
            maks = fmax(maks, fabs(v - B[u][s]));
        }
        printf("langkah %2d: %2d x %2d = %4d byte, galat maksimum %.2f detik\\n", l, n, n, n * n, maks);
    }
    return 0;
}`,
      keluaran: `langkah 10:  8 x  8 =   64 byte, galat maksimum 6.56 detik
langkah  5: 15 x 15 =  225 byte, galat maksimum 5.08 detik
langkah  2: 36 x 36 = 1296 byte, galat maksimum 2.36 detik
langkah  1: 71 x 71 = 5041 byte, galat maksimum 0.50 detik`,
      catatan: `**Hasilnya untuk langkah 2: 1.296 byte.** Galat maksimumnya 2,36 detik, kurang dari separuh galat langkah 5. Ukurannya hampir enam kali lipat, tetapi masih seperempat dari tabel penuhnya.

**Yang tidak hilang walaupun langkahnya 1:** galat setengah detik dari pembulatan ke bilangan bulat.

Untuk lampu lalu lintas, meleset satu atau dua detik tidak berarti apa-apa. Pilihannya bergantung pada sisa flash, bukan pada galatnya.`
    },
    {
      petunjuk: 'Kedua angka sudah dikali 256. Setelah dikalikan, hasilnya terkali 256 dua kali. Berapa kali harus dibagi lagi?',
      jawab: `- 0,75 → 192
- 0,5 → 128
- 192 × 128 = 24.576. Dibagi 256 = **96**
- 96 / 256 = **0,375**`,
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdint.h>
typedef int16_t q8;
#define Q8(x) ((q8)((x) * 256 + ((x) < 0 ? -0.5 : 0.5)))
static q8 kali(q8 a, q8 b) { return (q8)(((int32_t)a * b + 128) >> 8); }        /* +128 supaya membulat */
int main(void) {
    double u[][2] = {{0.75, 0.5}, {0.1, 0.1}, {-1.5, 2.25}, {11.0, 11.0}, {12.0, 12.0}};
    for (int i = 0; i < 5; i++) {
        q8 h = kali(Q8(u[i][0]), Q8(u[i][1]));
        printf("%5.2f x %5.2f = Q8 %6d = %9.5f (tepat %8.4f)\\n", u[i][0], u[i][1], h, h / 256.0, u[i][0] * u[i][1]);
    }
    return 0;
}`,
      keluaran: ` 0.75 x  0.50 = Q8     96 =   0.37500 (tepat   0.3750)
 0.10 x  0.10 = Q8      3 =   0.01172 (tepat   0.0100)
-1.50 x  2.25 = Q8   -864 =  -3.37500 (tepat  -3.3750)
11.00 x 11.00 = Q8  30976 = 121.00000 (tepat 121.0000)
12.00 x 12.00 = Q8 -28672 = -112.00000 (tepat 144.0000)`,
      catatan: `**Baris kedua:** 0,1 tidak bisa disimpan persis. Hasilnya 0,01172, bukan 0,01, meleset 17%. Untuk angka sekecil itu, pakai skala yang lebih besar, misalnya Q15.

**Baris terakhir meluap.** Q8 di dalam 16 bit hanya memuat −128 sampai hampir 128, dan 144 berubah menjadi angka negatif tanpa peringatan apa pun.

**\`int32_t\` di hasil antaranya wajib di AVR.** Di sana \`int\` hanya 16 bit, sehingga 192 × 256 saja sudah meluap.`
    },
    {
      petunjuk: 'Hitung arus rata-ratanya dulu: berapa bagian dari satu menit alatnya aktif?',
      jawab: `- Aktif: 5 mA × 0,1 / 60 = 0,00833 mA
- Tidur: 0,010 mA × 59,9 / 60 = 0,00998 mA
- Rata-rata: **0,0183 mA**
- 1.000 / 0,0183 ≈ 54.600 jam ≈ 2.275 hari ≈ **6,2 tahun**`,
      bahasa: 'c',
      kode: `#include <stdio.h>
static double tahun(double ma, double detik, double tiap, double tidur) {
    double rata = (ma * detik + tidur * (tiap - detik)) / tiap;
    return 1000 / rata / 24 / 365;
}
int main(void) {
    printf("seperti di soal          : %5.1f tahun\\n", tahun(5, .1, 60, .010));
    printf("masa aktif dipangkas 1/2 : %5.1f tahun\\n", tahun(5, .05, 60, .010));
    printf("arus tidur dipangkas 1/2 : %5.1f tahun\\n", tahun(5, .1, 60, .005));
    printf("arus tidur 1 mA          : %5.2f tahun\\n", tahun(5, .1, 60, 1.0));
    return 0;
}`,
      keluaran: `seperti di soal          :   6.2 tahun
masa aktif dipangkas 1/2 :   8.1 tahun
arus tidur dipangkas 1/2 :   8.6 tahun
arus tidur 1 mA          :  0.11 tahun`,
      catatan: `**Yang mengejutkan:** lebih dari separuh baterainya habis saat alatnya **tidur**. Mempercepat program tidak lagi banyak menolong.

**Baris terakhir adalah papan Arduino biasa.** Regulator dan LED dayanya tetap menyala. Baterai yang seharusnya bertahan enam tahun habis dalam enam minggu.

**Angka enam tahun itu terlalu indah.** Baterai kehilangan isinya sendiri walaupun tidak dipakai. Untuk baterai isi ulang, itu bisa beberapa persen per bulan.`
    },
    {
      petunjuk: 'Gambarkan kedua fungsinya. Di mana garis lurus di antara dua titik tidak mengikuti kurvanya?',
      jawab: `**Sinus melengkung halus.** Di antara dua titik yang berdekatan, garis lurus hampir menempel pada kurvanya.

**Keluaran fuzzy punya tekukan.** Saat sebuah aturan mulai atau berhenti berlaku, arahnya berubah mendadak. Kalau tekukannya jatuh di tengah dua titik tabel, garis lurusnya memotong jalan.`,
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <math.h>
static double sinus(double x) { return sin(x * 1.5707963267948966 / 70); }
static double tekuk(double x) { return x < 17 ? 0 : x < 27 ? (x - 17) / 10 : 1; }
static double galat(double (*f)(double), int l) {
    double m = 0;
    for (int x = 0; x < 70; x++) { int a = x / l * l; double t = (double)(x - a) / l; m = fmax(m, fabs((1 - t) * f(a) + t * f(a + l) - f(x))); }
    return m;
}
int main(void) {
    printf("langkah   sinus     bertekuk\\n");
    for (int l = 10; l >= 5; l -= 5) printf("%7d %8.4f %10.4f\\n", l, galat(sinus, l), galat(tekuk, l));
    return 0;
}`,
      keluaran: `langkah   sinus     bertekuk
     10   0.0062     0.2100
      5   0.0015     0.1200`,
      catatan: `**Perhatikan cara turunnya.** Saat langkahnya dibagi dua, galat sinus turun menjadi **seperempat**. Galat fungsi bertekuk hanya turun **kira-kira separuh**.

**Penyelesaian untuk fungsi bertekuk:** letakkan titik tabelnya tepat **di** tekukannya. Untuk kontroler ini, tekukannya diketahui, yaitu di tepi setiap himpunan: 15, 25, 32,5, 40, dan 50.`
    },
    {
      petunjuk: 'Cari kata "FPU" di lembar datanya. Lalu bandingkan harga chipnya dengan harga waktumu.',
      jawab: `**Contohnya:**

| Chip | Unit float |
|---|---|
| ARM Cortex-M4F, misalnya keluarga STM32F4 | presisi tunggal |
| ARM Cortex-M7 | tunggal, sebagian juga ganda |
| ESP32 generasi pertama dan ESP32-S3 | presisi tunggal |
| ATmega328P, Cortex-M0+, ESP32-C3 | **tidak ada** |

**Lebih masuk akal memilih chip ber-FPU kalau:**

- Rumusnya masih sering berubah. Fixed-point harus diperiksa ulang rentangnya setiap kali
- Alatnya dibuat sedikit. Selisih harga chip untuk 50 alat lebih murah daripada seminggu kerjamu
- Rentang angkanya sangat lebar, misalnya penyaring sinyal atau perhitungan posisi

**Lebih masuk akal fixed-point kalau:** alatnya dibuat puluhan ribu, dayanya sangat terbatas, atau hasilnya harus sama persis bit demi bit.

**Jebakannya:** di chip dengan FPU presisi tunggal, \`double\` tetap dihitung dengan perangkat lunak. Menulis \`x * 0.1\` memakai \`double\`, sedangkan \`x * 0.1f\` memakai FPU-nya. Satu huruf itu bisa berarti beda puluhan kali.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — deskripsi resmi Kurikulum 2021
   menyebut studi kasus pengaman kendaraan, alat bantu
   tunanetra, dan alat rumah tangga. Rujukan: lembar data HC-SR04
   untuk cara kerja sensor ultrasonik, serta literatur alat bantu
   jalan tunanetra. INI RANCANGAN DI ATAS KERTAS: tidak ada alat
   yang dirakit. Peluang deteksi, arus, dan waktu reaksi di
   contoh adalah andaian yang wajar, bukan hasil ukur.
   ============================================================ */

TOPICS.push({
  id: 'tertanam-rancangan',
  judul: 'Studi Kasus: Pengaman Kendaraan & Alat Bantu Tunanetra',
  kategori: 'tertanam',
  tag: ['studi kasus', 'perancangan tertanam', 'alarm kendaraan', 'tongkat tunanetra', 'mesin keadaan', 'anggaran daya', 'fail-safe'],
  ringkas: 'Alat tertanam yang gagal biasanya gagal di atas kertas: jangkauan terlalu pendek, alarm terlalu sering, atau diam saat rusak. Semua itu bisa dihitung sebelum membeli komponen.',

  fungsi: `**Merancang alat nyata dari kebutuhan orangnya, lalu memeriksanya dengan hitungan sebelum dirakit.**

Terpakai di:

- **Tugas akhir** — dosen bertanya "kenapa sensor ini?"
- **Pengaman motor** — alarm yang tidak dimatikan pemiliknya karena kesal
- **Alat bantu** — orang mempercayakan keselamatannya
- **Rumah pintar** — lampu yang menurut saat jaringan putus`,

  feynman: {
    inti: `Temanmu membuat tongkat pintar yang bergetar kalau ada halangan **satu meter** di depan. Ia bangga, dan alatnya memang bekerja.

Coba hitung. Orang berjalan 1,2 meter setiap detik. Sensor mengukur, motor mulai bergetar, tangan merasakannya, otak menyuruh berhenti, kaki berhenti. Sekitar satu detik. Dalam satu detik itu ia sudah berjalan **1,2 meter**.

Alat itu bekerja sempurna, dan orangnya tetap menabrak tembok. Kesalahannya bukan di kabel atau kode. Kesalahannya ada di angka "satu meter" yang tidak pernah dihitung.`,
    istilah: [
      { awam: 'daftar keadaan alat dan perpindahannya', teknis: 'mesin keadaan (state machine)' },
      { awam: 'jatah waktu dari kejadian sampai tindakan', teknis: 'anggaran waktu (latency budget)' },
      { awam: 'berapa banyak listrik yang dipakai tiap bagian', teknis: 'anggaran daya (power budget)' },
      { awam: 'saat rusak, jatuh ke keadaan aman', teknis: 'fail-safe' },
      { awam: 'perintah yang aman diulang', teknis: 'idempotent' }
    ],
    uji: [
      'Kenapa jangkauan satu meter tidak cukup untuk orang berjalan?',
      'Kenapa alarm palsu sama berbahayanya dengan alarm yang diam?',
      'Apa yang harus dilakukan tongkat saat sensornya mati?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun kebutuhan, mesin keadaan, anggaran waktu dan daya, serta tabel kegagalan untuk sebuah alat kecil.',
    alat: ['Kertas dan lembar data komponen', 'Simulator seperti Wokwi', 'Python'],
    langkah: [
      { judul: 'Bicara dengan pemakainya',
        isi: `Terutama kalau kamu bukan salah satunya.` },
      { judul: 'Tulis kebutuhan berangka',
        isi: `"Berhenti 0,5 m sebelum halangan pada 1,2 m per detik".` },
      { judul: 'Gambar mesin keadaannya',
        isi: `Termasuk rusak dan baterai habis.` },
      { judul: 'Hitung waktu, daya, dan salah',
        isi: `Sebelum memilih komponen.` },
      { judul: 'Uji yang paling berbahaya dulu',
        isi: `Bukan yang paling mudah.` }
    ],
    cek: [
      'Setiap kebutuhan punya angka dan cara mengujinya',
      'Alat memberi tahu saat ia sendiri rusak',
      'Lama baterai dihitung dari rata-rata, bukan dari satu bagian',
      'Orang yang akan memakainya pernah mencoba'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tongkat yang bergetar terlambat 35 sentimeter',

  konsep: `
**Kasus 1: pengaman kendaraan**

Kebutuhannya bukan "berbunyi saat disentuh", melainkan "berbunyi saat dicuri, dan **hampir tidak pernah** selain itu". Alarm yang berbunyi karena truk lewat akan dimatikan pemiliknya, dan sesudah itu tidak melindungi apa pun.

| Bagian | Pilihan |
|---|---|
| getar | akselerometer atau sensor getar |
| gerak | kemiringan atau perpindahan GPS |
| memberi tahu | sirene, dan pesan ke ponsel |
| mengenali pemilik | remote dengan kode yang berganti |

Memutus mesin dari jauh terdengar menarik, tetapi kalau terjadi saat motor melaju, alatnya yang membahayakan. Izinkan hanya saat berhenti.

**Kasus 2: tongkat tunanetra**

Tongkat putih biasa sudah sangat baik untuk **lantai**: lubang, tangga, trotoar. Yang tidak terjangkau adalah halangan setinggi dada dan kepala. Jadi alatnya sebaiknya **melengkapi** tongkat, bukan menggantikannya. Keluarannya getaran, karena telinga dipakai untuk mendengar lalu lintas.

Sensor ultrasonik lemah pada kain, permukaan miring yang memantulkan suara ke arah lain, dan lubang.

**Kasus 3: alat rumah tangga**

Jaringan rumah kadang putus. Perintah "balikkan" berbahaya kalau diulang, sedangkan "nyalakan" aman diulang berapa kali pun. Saklar di dinding harus tetap bekerja tanpa internet.

**Kegagalan**

Untuk setiap bagian tanyakan: kalau ini mati, apa yang dilihat pemakainya? Jawaban terburuk adalah "tidak ada", karena diam terdengar sama dengan aman.

**Listrik**

Kalikan arus tiap bagian dengan bagian waktunya menyala. Yang besar tetapi jarang sering kalah oleh yang kecil tetapi terus-menerus. Cara tidur mikrokontroler ada di topik Daya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`telat = gema + olah + mulai_getar + reaksi
sisa = jangkauan - telat * laju_jalan - langkah_berhenti`,
      penjelasan: `
**Bagian 1**: sentuhan kucing membuat alat waspada lalu tenang lagi. Getaran kedua baru menyalakan sirene.

**Bagian 2**: satu sensor getar memberi 1,47 alarm palsu per hari. Meminta **keduanya** membuatnya nyaris nol, dengan bayaran 15% pencuri lolos, dibanding 5%. Hitungan ini menganggap kedua sensor salah secara terpisah; truk besar bisa mengelabui keduanya bersamaan.

**Bagian 3**: jangkauan 1 meter membuat pemakainya menabrak, telat 35 cm. Merata-ratakan lima pengukuran supaya halus menambah telatnya 29 cm. Jangkauan 2 meter baru aman.

**Bagian 4**: satu sensor yang menghadap depan hampir tidak melihat lubang dan dahan.

**Bagian 5**: motor getar paling rakus saat menyala, tetapi hanya 11% dari pemakaian. Yang menghabiskan baterai mikrokontroler dan Bluetooth, karena tidak pernah tidur.

**Bagian 6**: "balikkan lampu" yang diulang salah 8,7% kali. Dengan nomor urut, 0,03%.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Merancang alat tertanam di atas kertas: apa
# yang dihitung SEBELUM membeli komponen.
# ============================================
import random

r = random.Random(6)

print("1) Pengaman kendaraan sebagai mesin keadaan")
ATUR = {("mati", "kunci"): "siaga", ("siaga", "getar"): "waspada",
        ("waspada", "tenang"): "siaga", ("waspada", "getar"): "sirene",
        ("waspada", "gerak"): "sirene", ("siaga", "gerak"): "sirene",
        ("sirene", "habis"): "siaga"}
for k in ("siaga", "waspada", "sirene"):
    ATUR[k, "pemilik"] = "mati"


def jalan(kejadian):
    s = ["mati"]
    for e in kejadian.split():
        s.append(ATUR.get((s[-1], e), s[-1]))
    return " > ".join(s)


print("   kucing :", jalan("kunci getar tenang"))
print("   pencuri:", jalan("kunci getar getar habis"))
print("   pemilik:", jalan("kunci getar pemilik getar"))

print("\n2) Satu sensor atau dua? (peluang andaian)")
for nama, f in (("getar saja", lambda g, m: g),
                ("gerak saja", lambda g, m: m),
                ("salah satu", lambda g, m: g or m),
                ("keduanya", lambda g, m: g and m)):
    r.seed(6)
    palsu = sum(f(r.random() < .010, r.random() < .004)
                for _ in range(30 * 24 * 6)) / 30      # per 10 menit
    kena = sum(f(r.random() < .95, r.random() < .90)
               for _ in range(20000)) / 20000
    print(f"   {nama:<11}: alarm palsu {palsu:.2f} per hari,"
          f" pencuri ketahuan {kena:.0%}")

print("\n3) Tongkat tunanetra: cukupkah waktunya?")
JALAN = 1.2                           # meter per detik
for jangkau in (1, 2, 3):
    gema = 2 * jangkau / 343          # suara pergi dan kembali
    for nama, olah in (("ukur 1x", .02), ("rata-rata 5x", .02 + 4 * .06)):
        telat = gema + olah + .15 + .7    # motor getar + reaksi orang
        print(f"   jangkau {jangkau} m, {nama:<12}: berhenti"
              f" {jangkau - telat * JALAN - .3:+.2f} m dari halangan")

print("\n4) Sensor ultrasonik tidak melihat semuanya")
HALANG = {"dinding": (.99, "depan"), "tiang tipis": (.80, "depan"),
          "kain tebal": (.45, "depan"), "lubang di jalan": (.02, "bawah"),
          "dahan setinggi kepala": (.05, "atas")}
for h, (p, letak) in HALANG.items():
    t = p if letak == "depan" else .9  # sensor kedua diarahkan ke sana
    print(f"   {h:<22}: satu sensor {p:.0%}, ditambah sensor"
          f" {letak if letak != 'depan' else 'lain'} {max(p, t):.0%}")

print("\n5) Baterai: siapa yang menghabiskan?")
BAGIAN = {"mikrokontroler": (15, 1), "ultrasonik": (15, .3),
          "motor getar": (80, .05), "Bluetooth": (12, 1)}
total = sum(a * d for a, d in BAGIAN.values())
for n, (a, d) in BAGIAN.items():
    print(f"   {n:<15}: {a * d:5.1f} mA ({a * d / total:.0%})")
print(f"   baterai 1000 mAh, terpakai 80%: {800 / total:.0f} jam")

print("\n6) Perintah lewat jaringan yang kadang putus")


def kirim(aman, n=20000, hilang=.1):
    salah = 0
    for _ in range(n):
        lampu, sudah = False, False
        for _ in range(4):            # diulang sampai ada balasan
            if r.random() > hilang:   # perintah sampai
                if not (aman and sudah):
                    lampu = not lampu
                sudah = True
                if r.random() > hilang:   # balasan sampai
                    break
        salah += not lampu
    return salah / n


print(f"   'balikkan lampu' diulang      : {kirim(False):.1%} salah")
print(f"   sama, tetapi bernomor urut    : {kirim(True):.2%} salah")

print("\n7) Kalau bagian ini rusak, apa yang terjadi?")
for bagian, gejala, aman in (
        ("sensor tongkat", "tidak ada gema", "getar pola khusus: 'aku buta'"),
        ("baterai", "di bawah 15%", "bunyi, jangan mati diam-diam"),
        ("alarm motor", "kabel diputus", "baterai cadangan membunyikan")):
    print(f"   {bagian:<15}: {gejala:<14} -> {aman}")`
  },

  output: `1) Pengaman kendaraan sebagai mesin keadaan
   kucing : mati > siaga > waspada > siaga
   pencuri: mati > siaga > waspada > sirene > siaga
   pemilik: mati > siaga > waspada > mati > mati

2) Satu sensor atau dua? (peluang andaian)
   getar saja : alarm palsu 1.47 per hari, pencuri ketahuan 95%
   gerak saja : alarm palsu 0.87 per hari, pencuri ketahuan 90%
   salah satu : alarm palsu 2.33 per hari, pencuri ketahuan 99%
   keduanya   : alarm palsu 0.00 per hari, pencuri ketahuan 85%

3) Tongkat tunanetra: cukupkah waktunya?
   jangkau 1 m, ukur 1x     : berhenti -0.35 m dari halangan
   jangkau 1 m, rata-rata 5x: berhenti -0.64 m dari halangan
   jangkau 2 m, ukur 1x     : berhenti +0.64 m dari halangan
   jangkau 2 m, rata-rata 5x: berhenti +0.35 m dari halangan
   jangkau 3 m, ukur 1x     : berhenti +1.64 m dari halangan
   jangkau 3 m, rata-rata 5x: berhenti +1.35 m dari halangan

4) Sensor ultrasonik tidak melihat semuanya
   dinding               : satu sensor 99%, ditambah sensor lain 99%
   tiang tipis           : satu sensor 80%, ditambah sensor lain 80%
   kain tebal            : satu sensor 45%, ditambah sensor lain 45%
   lubang di jalan       : satu sensor 2%, ditambah sensor bawah 90%
   dahan setinggi kepala : satu sensor 5%, ditambah sensor atas 90%

5) Baterai: siapa yang menghabiskan?
   mikrokontroler :  15.0 mA (42%)
   ultrasonik     :   4.5 mA (13%)
   motor getar    :   4.0 mA (11%)
   Bluetooth      :  12.0 mA (34%)
   baterai 1000 mAh, terpakai 80%: 23 jam

6) Perintah lewat jaringan yang kadang putus
   'balikkan lampu' diulang      : 8.7% salah
   sama, tetapi bernomor urut    : 0.03% salah

7) Kalau bagian ini rusak, apa yang terjadi?
   sensor tongkat : tidak ada gema -> getar pola khusus: 'aku buta'
   baterai        : di bawah 15%   -> bunyi, jangan mati diam-diam
   alarm motor    : kabel diputus  -> baterai cadangan membunyikan`,

  proyek: [
    {
      nama: 'Lampu lalu lintasku mengira jalan itu sepi (proyek Logika Fuzzy)',
      isi: `Proyek Fuzzy kelompokku mengatur lama lampu hijau dari jumlah kendaraan di dua jalur, 0 sampai 70. Aturannya sudah dibahas di mata kuliah Fuzzy. Di sini kuajukan pertanyaan topik ini: **bagaimana kalau sensornya mati?**

Sensor yang mati sering terbaca 0. Kuhitung ulang dengan himpunan dan aturan yang sama:

| Jalur utama | Jalur simpang | Hijau untuk jalur utama |
|---|---|---|
| 60 kendaraan | 10 kendaraan | 58,9 detik |
| 60, tetapi sensornya mati (terbaca 0) | 10 kendaraan | **17,4 detik** |

Jalan yang paling padat mendapat hijau hampir paling pendek, dan sistemnya tidak merasa ada yang aneh, karena 0 adalah masukan yang sah. Programku memeriksa angka di luar 0–70 dan menolak huruf, tetapi tidak bisa membedakan "tidak ada kendaraan" dari "tidak ada sensor".

Yang seharusnya ada:

- Nilai khusus untuk "tidak diketahui", bukan 0
- Kecurigaan kalau jalur utama terbaca 0 selama lima menit pada jam sibuk
- Keadaan aman: kembali ke waktu tetap, misalnya 35 detik, sambil melapor

Fuzzy menangani data yang **samar** dengan baik. Data yang **bohong** harus ditangani sebelum sampai ke sana.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memilih komponen sebelum menulis kebutuhan',
      kenapa: 'Alatnya menyesuaikan sensor, bukan orangnya.',
      benar: 'Tulis kebutuhan berangka dulu.'
    },
    {
      salah: 'Merancang alat bantu tanpa bertanya kepada pemakainya',
      kenapa: 'Menyelesaikan masalah yang tidak ada.',
      benar: 'Wawancara dan uji bersama sejak awal.'
    },
    {
      salah: 'Diam saat rusak',
      kenapa: 'Pemakai mengira aman.',
      benar: 'Beri tanda khusus saat sensor atau baterai gagal.'
    },
    {
      salah: 'Menyebut prototipe sebagai alat keselamatan',
      kenapa: 'Orang mempercayainya melebihi kemampuannya.',
      benar: 'Tulis batasnya dengan jelas dan uji di tempat aman.'
    }
  ],

  analogi: `Memesan sepatu untuk orang lain. Kamu bisa memilih bahan terbaik dan jahitan paling rapi. Kalau kakinya tidak pernah diukur, sepatunya tetap tidak bisa dipakai berjalan.`,

  latihan: [
    'Hitung sisa jarak untuk orang yang berjalan 0,8 m per detik dengan jangkauan 1,5 m.',
    'Tambahkan keadaan "baterai lemah" ke mesin keadaan alarm.',
    'Tidurkan mikrokontroler 80% waktu. Berapa jam baterainya sekarang?',
    'Tulis tabel kegagalan untuk pintu otomatis.'
  ],
  kunci: [
    {
      petunjuk: 'Waktu total = gema + olah + getar + reaksi. Kalikan dengan kecepatan jalannya, lalu kurangi juga panjang langkah terakhirnya.',
      bahasa: 'python',
      kode: `def sisa(jangkau, laju, olah=.02):
    telat = 2 * jangkau / 343 + olah + .15 + .7
    return jangkau - telat * laju - .3
print(f"0,8 m/detik, ukur 1x      : {sisa(1.5, .8):+.2f} m")
print(f"0,8 m/detik, rata-rata 5x : {sisa(1.5, .8, .02 + 4 * .06):+.2f} m")
print(f"1,2 m/detik, ukur 1x      : {sisa(1.5, 1.2):+.2f} m")
aman = min(j / 100 for j in range(50, 400) if sisa(j / 100, .8, .26) >= .5)
print(f"jangkauan supaya selalu tersisa 0,5 m: {aman:.2f} m")`,
      keluaran: `0,8 m/detik, ukur 1x      : +0.50 m
0,8 m/detik, rata-rata 5x : +0.31 m
1,2 m/detik, ukur 1x      : +0.15 m
jangkauan supaya selalu tersisa 0,5 m: 1.70 m`,
      catatan: `**Tersisa 0,50 meter.** Cukup, dan masih cukup kalau sensornya dirata-ratakan lima kali.

**Yang menentukan bukan sensornya.** Dari 0,88 detik keterlambatan, 0,7 detik adalah waktu reaksi orangnya, dan 0,15 detik waktu motor getarnya mulai terasa. Mengganti mikrokontroler dengan yang lebih cepat tidak mengubah apa pun.

**Angka 0,7 detik itu rata-rata.** Orang yang lelah, atau sedang berbicara, bisa butuh dua kali lebih lama. Rancang untuk hari yang buruk, bukan yang rata-rata.`
    },
    {
      petunjuk: 'Dari keadaan mana saja baterai bisa menjadi lemah? Lalu, apa yang masih harus dijaga alatnya?',
      bahasa: 'python',
      kode: `ATUR = {("mati", "kunci"): "siaga", ("siaga", "getar"): "waspada", ("waspada", "tenang"): "siaga",
        ("waspada", "getar"): "sirene", ("waspada", "gerak"): "sirene", ("siaga", "gerak"): "sirene",
        ("sirene", "habis"): "siaga"}
ATUR["siaga", "lemah"] = ATUR["waspada", "lemah"] = "hemat"          # tiga baris baru
ATUR["hemat", "getar"] = "sirene pendek"
ATUR["sirene pendek", "habis"] = "hemat"; ATUR["hemat", "diisi"] = "siaga"
for k in ("siaga", "waspada", "sirene", "hemat", "sirene pendek"): ATUR[k, "pemilik"] = "mati"
def jalan(kejadian):
    s = ["mati"]
    for e in kejadian.split(): s.append(ATUR.get((s[-1], e), s[-1]))
    return " > ".join(s)
for nama, k in (("baterai turun", "kunci lemah getar habis"), ("diisi lagi", "kunci lemah diisi getar"),
                ("saat sirene", "kunci gerak lemah habis"), ("pemilik", "kunci lemah pemilik")):
    print(f"{nama:<14}: {jalan(k)}")`,
      keluaran: `baterai turun : mati > siaga > hemat > sirene pendek > hemat
diisi lagi    : mati > siaga > hemat > siaga > waspada
saat sirene   : mati > siaga > sirene > sirene > siaga
pemilik       : mati > siaga > hemat > mati`,
      catatan: `**Yang dilakukan di keadaan hemat:** Bluetooth dimatikan, sirenenya lebih pendek, dan pemilik diberi tahu lewat bunyi pendek saat kendaraan dikunci.

**Baris ketiga menunjukkan lubangnya.** Kejadian "lemah" datang saat sirene berbunyi, lalu diabaikan. Setelah sirenenya selesai, alatnya kembali ke siaga biasa, dan tidak pernah tahu baterainya lemah.

**Pelajarannya:** baterai lemah adalah **keadaan yang menetap**, bukan kejadian sesaat. Kirim ulang selama masih berlaku, atau periksa setiap kali masuk ke siaga.`
    },
    {
      petunjuk: 'Hanya mikrokontrolernya yang tidur. Arus rata-ratanya menjadi berapa dari 15 mA?',
      bahasa: 'python',
      kode: `BAGIAN = {"mikrokontroler": 15 * .2, "ultrasonik": 15 * .3, "motor getar": 80 * .05, "Bluetooth": 12}
total = sum(BAGIAN.values())
for n, a in BAGIAN.items(): print(f"{n:<15} {a:5.1f} mA ({a / total:.0%})")
print(f"total {total:.1f} mA, bertahan {800 / total:.0f} jam (sebelumnya {800 / 35.5:.0f} jam)")
tanpa_bt = total - 12 + 12 * .1
print(f"kalau Bluetooth juga hanya 10% waktu: {800 / tanpa_bt:.0f} jam")`,
      keluaran: `mikrokontroler    3.0 mA (13%)
ultrasonik        4.5 mA (19%)
motor getar       4.0 mA (17%)
Bluetooth        12.0 mA (51%)
total 23.5 mA, bertahan 34 jam (sebelumnya 23 jam)
kalau Bluetooth juga hanya 10% waktu: 63 jam`,
      catatan: `**34 jam,** dari 23 jam. Naik separuh, bukan lima kali lipat, karena mikrokontroler hanya 42% dari pemakaiannya.

**Sekarang yang paling boros adalah Bluetooth.** Menidurkannya menambah lebih banyak lagi. Itu pola umum: setelah satu bagian dihemat, periksa ulang siapa yang terbesar.

**Yang harus diperiksa sebelum menidurkannya:** apakah alatnya bangun cukup cepat? Tongkat ini mengukur setiap 60 milidetik. Tidur 48 dari 60 milidetik masih boleh. Tidur satu detik penuh berarti orangnya sudah berjalan lebih dari satu meter tanpa peringatan.`
    },
    {
      petunjuk: 'Tulis setiap bagiannya, lalu tanyakan: kalau ini diam, atau berbohong, pintunya sebaiknya terbuka atau tertutup?',
      jawab: `| Bagian | Gejala | Bahayanya | Yang dilakukan |
|---|---|---|---|
| Sensor gerak | tidak pernah mendeteksi | orang tertahan di dalam | tombol manual di kedua sisi |
| Sensor gerak | selalu mendeteksi | pintu terbuka terus | setelah 5 menit, beri tahu petugas |
| Sensor celah pintu | terhalang atau putus | pintu menjepit orang | anggap **ada orang**: pintu tetap terbuka |
| Motor | macet | arus naik, motor terbakar | arus dibatasi, berhenti, pintu bisa didorong |
| Sakelar batas | tidak terbaca | motor mendorong terus | batas waktu 5 detik untuk setiap gerakan |
| Listrik | padam | orang terkurung | baterai atau pegas membuka pintu |
| Program | macet | tidak ada tanggapan | watchdog, dan setelah menyala ulang pintu dibuka pelan |

**Aturan di balik semuanya:** saat ragu, pintunya **terbuka**. Itu disebut *fail-safe*. Untuk pintu ruang server mungkin sebaliknya, tetapi jalan keluar untuk orang di dalam tetap harus ada.

**Baris ketiga yang paling sering salah.** Kabel yang putus harus dibaca sebagai bahaya, bukan sebagai "tidak ada orang". Karena itu sensor keselamatan dirancang mengirim sinyal **terus-menerus** saat aman.`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-komunikasi',
  judul: 'UART, I2C, SPI & MQTT',
  kategori: 'tertanam',
  tag: [
    'UART',
    'I2C',
    'SPI',
    'MQTT',
    'DMA',
    'CRC',
    'bus',
    'ESP32',
    'sensor',
    'komunikasi serial'
  ],
  ringkas: 'Bagaimana mikrokontroler berbicara dengan sensor di sebelahnya, dan dengan peladen di kota lain.',
  fungsi: `**Hampir tidak ada proyek tertanam yang bekerja sendirian.**

Sensor suhu memakai I2C, kartu SD memakai SPI, modul GPS memakai UART, dan datanya dikirim ke internet lewat MQTT.

Terpakai di:

- **Proyek IoT** — hampir semua modul memakai salah satu dari tiga bus ini
- **Mencari kesalahan** — tahu kenapa sensor "tidak terdeteksi"
- **Otomatisasi rumah dan pertanian** — MQTT menghubungkan puluhan alat`,
  feynman: {
    inti: `**UART**: dua orang bicara lewat dua kaleng dan tali. Tidak ada dirigen, jadi keduanya harus sepakat dulu secepat apa bicaranya.

**I2C**: satu ruang kelas. Guru memanggil **nomor absen**, dan hanya murid itu yang menjawab. Cukup dua kabel untuk semua murid.

**SPI**: guru menunjuk murid dengan **menyentuh pundaknya**. Setiap murid butuh satu kabel tambahan, tetapi bicaranya jauh lebih cepat dan bisa dua arah sekaligus.

**MQTT**: papan pengumuman dengan banyak map. Sensor menempel kertas di map "rumah/dapur/suhu". Siapa pun yang berlangganan map itu langsung mendapat salinannya. Penempel dan pembaca tidak saling kenal.`,
    istilah: [
      {
        awam: 'kecepatan bicara yang disepakati',
        teknis: 'baud rate'
      },
      {
        awam: 'nomor absen',
        teknis: 'alamat I2C'
      },
      {
        awam: 'menyentuh pundak',
        teknis: 'chip select'
      },
      {
        awam: 'papan pengumuman',
        teknis: 'broker MQTT'
      },
      {
        awam: 'nama map',
        teknis: 'topik'
      },
      {
        awam: 'angka pemeriksa di akhir pesan',
        teknis: 'CRC'
      }
    ],
    uji: [
      'Kenapa salah baud rate menghasilkan huruf aneh, bukan pesan galat?',
      'Bagaimana dua sensor dengan alamat I2C sama bisa dipasang bersamaan?',
      'Kapan QoS 1 MQTT bisa mengirim pesan dua kali, dan apa akibatnya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memilih bus untuk sebuah sensor, membaca isi satu pesan bit demi bit, dan merancang topik MQTT.',
    alat: [
      'Python 3',
      'ESP32 atau Arduino, dan simulator Wokwi (opsional)'
    ],
    langkah: [
      {
        judul: 'Baca lembar data satu sensor',
        isi: 'Cari tiga hal: busnya, tegangannya (3,3 V atau 5 V), dan alamatnya.'
      },
      {
        judul: 'Pindai alamat I2C',
        isi: 'Kirim alamat 1 sampai 127, lalu catat siapa yang menjawab. Ini langkah pertama setiap kali sensor diam.'
      },
      {
        judul: 'Bedah satu bita UART',
        isi: 'Tulis bit mulai, delapan bit data dari yang paling kecil, dan bit berhenti.'
      },
      {
        judul: 'Tambahkan CRC',
        isi: 'Rusak satu bit dengan sengaja, dan pastikan penerima menolaknya.'
      },
      {
        judul: 'Rancang topik',
        isi: 'Dari umum ke khusus: lokasi, ruang, alat, besaran.'
      },
      {
        judul: 'Tentukan QoS dan retained',
        isi: 'Suhu tiap menit cukup QoS 0. Perintah buka pintu tidak.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan kabel mana untuk apa di ketiga bus',
      'Pesan rusak ditolak oleh CRC',
      'Topikmu bisa dilanggan per ruang maupun per besaran'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Tiga bus**

| | UART | I2C | SPI |
|---|---|---|---|
| Kabel sinyal | 2 | 2 | 3 + 1 per alat |
| Detak bersama | tidak | ya | ya |
| Jumlah alat | 2 | banyak, lewat alamat | banyak, lewat pemilih |
| Kecepatan umum | 9.600–115.200 bit/s | 100 atau 400 kbit/s | puluhan Mbit/s |
| Contoh | GPS, konsol | sensor suhu, layar OLED | kartu SD, layar TFT |

Yang sering terlupa: **GND kedua alat harus tersambung**. I2C butuh resistor *pull-up*. Alat 5 V bisa merusak pin 3,3 V.

**DMA** memindahkan data dari bus ke memori tanpa CPU. CPU cukup diberi tahu saat selesai.

**CAN** dipakai di kendaraan: dua kabel berlawanan, tahan gangguan, dan pesan terpenting menang otomatis.

**MQTT**

- *Publish* dan *subscribe* lewat **broker**
- \`+\` mewakili satu tingkat, \`#\` mewakili semua sisanya
- **QoS 0**: paling banyak sekali. **QoS 1**: minimal sekali, bisa kembar. **QoS 2**: tepat sekali, paling mahal.
- **Retained**: pesan terakhir disimpan, sehingga pelanggan baru langsung tahu keadaannya
- **Last will**: broker mengumumkan kalau sebuah alat tiba-tiba hilang

Pakai TLS dan kata sandi. Broker terbuka di internet berarti siapa pun bisa membaca dan memerintah alatmu.`,
  logicSyntax: [
    {
      bahasa: 'cpp',
      kode: `Wire.begin();
for (byte a = 1; a < 127; a++) {
  Wire.beginTransmission(a);
  if (Wire.endTransmission() == 0) {      // 0 = ada yang menjawab (ACK)
    Serial.print("ditemukan: 0x");
    Serial.println(a, HEX);
  }
}`,
      penjelasan: `Pemindai ini menjawab pertanyaan terpenting: **kabelnya salah, atau kodenya?** Kalau alamatnya muncul, kabelnya benar.

Tidak ada data yang dikirim. Cukup alamatnya, lalu melihat apakah ada yang menarik kabel ke bawah sebagai tanda "hadir".

Kalau tidak ada yang ditemukan, periksa berurutan: GND, daya, SDA dan SCL tertukar, lalu *pull-up*. Potongan ini untuk Arduino dan tidak dijalankan di sini.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. UART: satu bita di atas kabel ----------
def uart(bita):
    return [0] + [(bita >> i) & 1 for i in range(8)] + [1]     # mulai, bit kecil dulu, berhenti
def baca(kabel, pengirim, penerima):
    """Contoh kabel di tengah tiap bit menurut jam PENERIMA."""
    hasil = 0
    for i in range(8):
        posisi = int((i + 1.5) * pengirim / penerima)
        hasil |= (kabel[posisi] if posisi < len(kabel) else 1) << i
    return hasil
print("== UART ==")
k = uart(ord("A"))
print("'A' =", k, "lama di 9600 baud: %.2f ms" % (len(k) / 9600 * 1000))
for b in (9600, 9800, 19200):
    x = baca(k, 9600, b)
    print("dibaca di", b, "->", hex(x), repr(chr(x)))

# ---------- 2. I2C: alamat dan jawaban ----------
print("\n== I2C ==")
alat = {0x76: "sensor suhu", 0x3C: "layar OLED"}
print("pindai:", [hex(a) + " " + alat[a] for a in range(1, 127) if a in alat])
print("bita pertama untuk membaca 0x76:", format(0x76 << 1 | 1, "08b"), "(7 bit alamat + 1 bit baca)")

# ---------- 3. CRC-8 ----------
def crc8(data):
    c = 0
    for b in data:
        c ^= b
        for _ in range(8):
            c = (c << 1 ^ 0x07) & 0xFF if c & 0x80 else c << 1
    return c
print("\n== CRC-8 ==")
pesan = bytes([0x01, 0x1A, 0x33])
rusak = bytes([0x01, 0x1B, 0x33])
print("crc", hex(crc8(pesan)), "| utuh:", crc8(pesan) == crc8(pesan), "| satu bit rusak:", crc8(rusak) == crc8(pesan))
tertangkap = sum(crc8(bytes([1, 0x1A ^ (1 << b), 0x33])) != crc8(pesan) for b in range(8))
print("8 kerusakan satu bit, tertangkap", tertangkap)

# ---------- 4. MQTT: pencocokan topik ----------
def cocok(pola, topik):
    p, t = pola.split("/"), topik.split("/")
    for i, x in enumerate(p):
        if x == "#":
            return True
        if i >= len(t) or x not in ("+", t[i]):
            return False
    return len(p) == len(t)
print("\n== MQTT ==")
for pola in ("rumah/+/suhu", "rumah/dapur/#", "rumah/dapur"):
    print(pola.ljust(14), [t for t in ("rumah/dapur/suhu", "rumah/kamar/suhu", "rumah/dapur/gas") if cocok(pola, t)])
saklar = lampu = False
for perintah in ("balik", "balik"):               # QoS 1 mengirim pesan yang sama dua kali
    saklar = not saklar
for perintah in ("nyala", "nyala"):
    lampu = perintah == "nyala"
print("pesan kembar 'balik' -> menyala?", saklar, "| pesan kembar 'nyala' -> menyala?", lampu)`
  },
  output: String.raw`== UART ==
'A' = [0, 1, 0, 0, 0, 0, 0, 1, 0, 1] lama di 9600 baud: 1.04 ms
dibaca di 9600 -> 0x41 'A'
dibaca di 9800 -> 0x41 'A'
dibaca di 19200 -> 0x6 '\x06'

== I2C ==
pindai: ['0x3c layar OLED', '0x76 sensor suhu']
bita pertama untuk membaca 0x76: 11101101 (7 bit alamat + 1 bit baca)

== CRC-8 ==
crc 0x27 | utuh: True | satu bit rusak: False
8 kerusakan satu bit, tertangkap 8

== MQTT ==
rumah/+/suhu   ['rumah/dapur/suhu', 'rumah/kamar/suhu']
rumah/dapur/#  ['rumah/dapur/suhu', 'rumah/dapur/gas']
rumah/dapur    []
pesan kembar 'balik' -> menyala? False | pesan kembar 'nyala' -> menyala? True`,
  proyek: [
    {
      nama: 'Bunyi peluit yang datang terlambat (percobaan untuk catatan ini)',
      isi: `Aku mencoba membaca huruf A yang dikirim di 9600 baud dengan penerima yang jamnya sedikit meleset. Di 9800 baud, selisih sekitar 2%, hurufnya masih benar. Di 19200 baud, yang terbaca 0x06, karakter lain sama sekali, dan **tidak ada galat**.

Itu menjelaskan pengalaman yang umum: layar serial penuh huruf aneh hampir selalu berarti baud rate-nya beda, bukan kodenya rusak.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Lupa menyambungkan GND kedua papan.',
      kenapa: 'Tegangan hanya berarti kalau diukur terhadap titik nol yang sama.',
      benar: 'Sambungkan GND lebih dulu, baru sinyalnya.'
    },
    {
      salah: 'Mengirim perintah "balik keadaan" lewat MQTT QoS 1.',
      kenapa: 'Pesan bisa tiba dua kali, sehingga lampunya menyala lalu mati lagi.',
      benar: 'Kirim keadaan yang diinginkan: "nyala" atau "mati".'
    },
    {
      salah: 'Memasang broker di internet tanpa kata sandi.',
      kenapa: 'Siapa pun bisa berlangganan "#" dan membaca seluruh isi rumahmu.',
      benar: 'Pakai TLS, akun per alat, dan batasi topik yang boleh dipakai tiap akun.'
    }
  ],
  analogi: `**UART** adalah dua orang berpantun bergantian: temponya harus sama. **I2C** adalah absen kelas. **SPI** adalah kasir dengan beberapa bel meja, satu bel per dapur. **CRC** adalah angka terakhir di struk yang membuktikan jumlahnya tidak salah tulis.

**MQTT** adalah grup pengumuman: pengirim tidak tahu siapa yang membaca, dan pesan yang disematkan (**retained**) selalu terlihat oleh anggota baru.`,
  latihan: [
    'Pilih bus untuk: layar warna besar, sensor kelembapan, dan penerima GPS. Beri alasannya.',
    'Tulis bit yang lewat di kabel untuk huruf Z pada UART.',
    'Rancang topik MQTT untuk kebun dengan 3 lahan, masing-masing punya sensor suhu, tanah, dan satu pompa.',
    'Kenapa suhu cukup QoS 0, sedangkan alarm kebakaran tidak?'
  ],
  kunci: [
    {
      petunjuk: 'Hitung berapa bit untuk satu layar penuh, lalu bagi dengan kecepatan setiap busnya.',
      jawab: `| Alat | Bus | Alasan |
|---|---|---|
| Layar warna besar | **SPI** | datanya paling banyak |
| Sensor kelembapan | **I2C** | datanya sedikit, dan bisa berbagi dua kabel dengan sensor lain |
| Penerima GPS | **UART** | mengirim teks terus-menerus tanpa diminta |`,
      bahasa: 'python',
      kode: `bit = 320 * 240 * 16
print(f"satu layar 320 x 240 warna 16 bit: {bit / 1e6:.2f} juta bit")
for nama, laju in (("UART 115200", 115200 * .8), ("I2C 400 kHz", 400e3 * 8 / 9), ("SPI 40 MHz", 40e6)):
    print(f"{nama:<12} {bit / laju:7.3f} detik per gambar = {laju / bit:6.2f} gambar per detik")`,
      keluaran: `satu layar 320 x 240 warna 16 bit: 1.23 juta bit
UART 115200   13.333 detik per gambar =   0.07 gambar per detik
I2C 400 kHz    3.456 detik per gambar =   0.29 gambar per detik
SPI 40 MHz     0.031 detik per gambar =  32.55 gambar per detik`,
      catatan: `Lewat I2C, satu gambar butuh lebih dari tiga detik. Lewat SPI, layarnya bisa menampilkan gerakan.

**Kenapa GPS tidak memakai I2C:** pada I2C, mikrokontroler yang selalu memulai pembicaraan. GPS punya sesuatu untuk dikatakan setiap detik, dan UART membiarkannya berbicara sendiri.

**Yang harus disiapkan untuk UART:** buffer penerima. Kalau programmu sibuk 100 ms, sebagian kalimat GPS-nya hilang.`
    },
    {
      petunjuk: 'Huruf Z adalah 0x5A. Tulis bitnya, balik urutannya, lalu tambahkan bit mulai dan bit berhenti.',
      jawab: `Z = 90 = 0x5A = \`01011010\`

Dikirim dari bit **terkecil**: 0 1 0 1 1 0 1 0

Dengan bit mulai (0) di depan dan bit berhenti (1) di belakang:`,
      bahasa: 'python',
      kode: `def uart(h):
    b = ord(h); return [0] + [(b >> i) & 1 for i in range(8)] + [1]
k = uart("Z")
print("bit  :", " ".join(map(str, k)))
print("arti : M", " ".join(str(i) for i in range(8)), "B   (M mulai, B berhenti, angka = nomor bit)")
print("kabel:", " ".join("-" if x else "_" for x in k), "  (- tinggi, _ rendah)")
print("lama di 115200 baud:", round(10 / 115200 * 1e6, 1), "mikrodetik")`,
      keluaran: `bit  : 0 0 1 0 1 1 0 1 0 1
arti : M 0 1 2 3 4 5 6 7 B   (M mulai, B berhenti, angka = nomor bit)
kabel: _ _ - _ - - _ - _ -   (- tinggi, _ rendah)
lama di 115200 baud: 86.8 mikrodetik`,
      catatan: `**Kenapa harus ada bit mulai:** saat tidak ada data, kabelnya diam di 1. Perubahan pertama ke 0 memberi tahu penerima "mulai hitung dari sini".

**Kenapa harus ada bit berhenti:** supaya kabelnya pasti kembali ke 1, sehingga bit mulai berikutnya terlihat.

Dari 10 bit yang lewat, 8 yang berisi data. Itu sebabnya 9.600 baud berarti 960 huruf per detik, bukan 1.200.`
    },
    {
      petunjuk: 'Susun dari yang umum ke yang khusus. Lalu pisahkan apa yang **dilaporkan** dari apa yang **diperintahkan**.',
      bahasa: 'python',
      kode: `topik = [f"kebun/lahan{n}/{t}" for n in (1, 2, 3) for t in ("suhu", "tanah", "pompa/status", "pompa/perintah")]
def cocok(pola, t):
    p, t = pola.split("/"), t.split("/")
    for i, x in enumerate(p):
        if x == "#": return True
        if i >= len(t) or x not in ("+", t[i]): return False
    return len(p) == len(t)
print("\\n".join(topik[:4])); print("... lahan 2 dan 3 sama, jumlahnya", len(topik), "topik\\n")
for siapa, pola in (("dasbor", "kebun/#"), ("grafik kelembapan", "kebun/+/tanah"), ("alat di lahan 2", "kebun/lahan2/pompa/perintah")):
    print(f"{siapa:<18} {pola:<30} menerima {sum(cocok(pola, t) for t in topik)}")`,
      keluaran: `kebun/lahan1/suhu
kebun/lahan1/tanah
kebun/lahan1/pompa/status
kebun/lahan1/pompa/perintah
... lahan 2 dan 3 sama, jumlahnya 12 topik

dasbor             kebun/#                        menerima 12
grafik kelembapan  kebun/+/tanah                  menerima 3
alat di lahan 2    kebun/lahan2/pompa/perintah    menerima 1`,
      catatan: `**Kenapa \`status\` dan \`perintah\` dipisah:** perintah "nyala" bukan bukti pompanya menyala. Dasbor harus menampilkan apa yang dilaporkan alatnya.

**Aturan lain yang ikut dirancang:**

- \`status\` dikirim dengan *retained*, supaya dasbor yang baru dibuka langsung tahu keadaannya
- \`perintah\` **tidak** boleh *retained*. Alat yang menyala ulang akan menjalankan perintah kemarin
- Isinya "nyala" atau "mati", bukan "balikkan"
- Setiap alat hanya boleh menulis di lahannya sendiri

**Pengaman yang tetap di alatnya:** pompa berhenti sendiri setelah 10 menit, walaupun perintah "mati" tidak pernah datang.`
    },
    {
      petunjuk: 'Kalau satu pesan hilang, kapan pesan berikutnya memperbaikinya?',
      jawab: `**Suhu dikirim setiap menit.** Kalau satu hilang, semenit kemudian datang yang baru, dan nilainya hampir sama. Mengulang pesan lama tidak ada gunanya. QoS 0 cukup, dan paling hemat baterai.

**Alarm kebakaran dikirim sekali.** Kalau hilang, tidak ada pesan berikutnya yang memperbaikinya. Pakai **QoS 1**: dikirim ulang sampai broker mengakuinya.

**Kenapa bukan QoS 2:** alarm yang datang dua kali tidak merugikan siapa pun. QoS 2 butuh dua kali lebih banyak bolak-balik, dan justru memperlambat pesan yang paling mendesak.

**QoS tidak cukup sendirian:**

- QoS hanya menjamin sampai ke **broker**. Ponsel yang mati tetap tidak berbunyi
- Kalau alatnya terbakar sebelum sempat mengirim, tidak ada pesan sama sekali. Untuk itu ada *last will*: broker mengumumkan bahwa alatnya menghilang
- Alarmnya sendiri harus berbunyi di tempat, tanpa menunggu internet

**Pertanyaan untuk setiap pesan yang kamu rancang:** lebih buruk mana, hilang sekali atau datang dua kali?`
    }
  ]
});

TOPICS.push({
  id: 'tertanam-dma',
  judul: 'DMA, Buffer Ganda & Handshaking: Data yang Mengalir Sendiri',
  kategori: 'tertanam',
  tag: ['DMA', 'buffer ganda', 'handshaking', 'RTS CTS', 'jitter', 'idle line', 'overrun', 'aliran data'],
  ringkas: 'Prosesor yang mengangkut data satu per satu tidak sempat memikirkannya. Suruh yang lain mengangkut.',

  fungsi: `**Memindahkan data deras dari sensor ke memori tanpa kehilangan satu pun, sementara prosesornya mengerjakan hal lain.**

Terpakai di:

- **Suara**, kamera, dan motor
- **Kartu SD** dan layar
- **GPS dan modem** yang mengirim kapan saja
- **Osiloskop** dan perekam data`,

  feynman: {
    inti: `Kamu koki, dan sayurnya datang satu per satu lewat jendela. Setiap wortel, bel berbunyi, kamu berhenti memotong, berjalan ke jendela, mengambil, dan kembali. Sepuluh wortel semenit masih bisa. Seribu wortel, dan kamu tidak pernah memasak.

**DMA** adalah pembantu yang berdiri di jendela. "Masukkan 64 wortel ke keranjang ini. Panggil aku kalau penuh." Belnya berbunyi sekali, bukan 64 kali.

Tetapi saat kamu mengambil wortel dari keranjang yang penuh, wortel baru terus berdatangan. Kalau ia menaruhnya di keranjang yang sama, wortelmu tercampur. Jadi pakai **dua keranjang**: kamu mengolah yang satu, ia mengisi yang lain, lalu bertukar.

Satu syarat: kamu harus selesai **sebelum** keranjang keduanya penuh. Setiap kali. Bukan rata-ratanya.`,
    istilah: [
      { awam: 'pemindah data tanpa prosesor', teknis: 'DMA' },
      { awam: 'satu diolah, satu diisi', teknis: 'buffer ganda (ping-pong)' },
      { awam: 'isyarat "aku siap" dan "sudah kuterima"', teknis: 'handshaking' },
      { awam: 'waktu cuplik yang maju mundur', teknis: 'jitter' },
      { awam: 'data lama tertimpa sebelum diolah', teknis: 'overrun' }
    ],
    uji: [
      'Kenapa waktu olah rata-rata yang cukup belum tentu aman?',
      'Kenapa ADC 12 bit yang dipicu dari perulangan bisa hanya memberi 5 bit?',
      'Kapan handshaking lebih baik daripada buffer yang lebih besar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang aliran data dari sensor sampai penyimpanan, menghitung ukuran buffernya, dan membuktikan tidak ada yang hilang.',
    alat: ['ESP32, Pico, atau STM32', 'Mikrofon I2S atau potensiometer', 'Penganalisis logika murah', 'gcc'],
    langkah: [
      { judul: 'Hitung derasnya', isi: 'Cuplikan per detik × byte per cuplikan.' },
      { judul: 'Cari jeda terpanjang penerimanya', isi: 'Kartu SD bisa berhenti 100–250 milidetik.' },
      { judul: 'Pilih ukuran buffernya', isi: 'Deras × jeda terpanjang × 2.' },
      { judul: 'Beri nomor urut di setiap blok', isi: 'Lubang di nomornya berarti data hilang.' },
      { judul: 'Nyalakan satu pin saat mengolah', isi: 'Lihat di penganalisis logika: berapa persen waktunya?' }
    ],
    cek: [
      'Penghitung overrun ada, dan nilainya nol setelah satu jam',
      'Waktu olah terpanjang di bawah waktu isi',
      'Pemicunya timer, bukan perulangan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dua separuh dan satu bendera kejujuran',

  konsep: `
**Tiga cara mengambil data**

| Cara | Beban prosesor | Cocok untuk |
|---|---|---|
| Polling | penuh | sekali saat menyala |
| Interupsi per data | 40–100 siklus per data | di bawah sekitar 50 ribu per detik |
| DMA | sekali per blok | yang deras |

**Rantai tanpa prosesor**: timer memicu ADC, ADC memicu DMA, DMA mengisi memori. Jarak antarcuplikan ditentukan kristal, bukan program.

**Kenapa itu penting (jitter)**: \`SNR = −20·log₁₀(2π·f·Δt)\`. Sinyal 1 kHz dengan jitter 5 µs hanya memberi sekitar 30 dB, setara 5 bit, sebagus apa pun ADC-nya.

**Buffer ganda**: DMA melingkar dengan dua interupsi, di **separuh** dan di **akhir**. Syaratnya:

\`waktu olah terlama < waktu mengisi satu separuh\`

Kalau waktu olahnya kadang melonjak, pakai antrean 4–8 blok. Rata-rata harus tetap lebih cepat daripada datangnya. Buffer hanya menyerap **lonjakan**, bukan kekurangan.

**Handshaking**

- *Dua kabel (STB/ACK)*: pengirim menaruh data dan menaikkan STB. Penerima mengambil dan menaikkan ACK. Keduanya turun lagi. Tidak pernah hilang, tetapi setiap data menunggu
- *RTS/CTS*: penerima berkata "berhenti dulu" saat buffernya hampir penuh. Batas atasnya harus menyisakan tempat untuk data yang **sudah telanjur di jalan**
- *XON/XOFF*: isyarat yang sama lewat data biasa. Tidak bisa untuk data biner mentah

**Pesan yang panjangnya tidak tentu** (GPS): DMA melingkar ditambah interupsi *idle line*, yaitu saat kabelnya diam selama satu huruf.

**Jebakan**

- Buffer DMA harus tetap ada. Jangan di stack fungsi yang sudah selesai
- Chip dengan cache (Cortex-M7): bersihkan atau batalkan cachenya. Alasannya dibahas di Organisasi dan Arsitektur Komputer
- Ukuran data dan perataan alamat harus cocok
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`#define N 256
static uint16_t buf[2 * N];                 /* diisi DMA tanpa henti */
static volatile int8_t siap = -1;           /* separuh mana yang boleh diolah */
static volatile uint32_t terlewat;

void isr_separuh(void) { if (siap >= 0) terlewat++; siap = 0; }
void isr_penuh(void)   { if (siap >= 0) terlewat++; siap = 1; }

void perulangan(void) {
    int s = siap;
    if (s < 0) { tidur(); return; }
    olah(&buf[s * N], N);
    if (siap == s) siap = -1;               /* belum ada separuh baru */
    else terlewat++;                        /* DMA sudah kembali saat kita mengolah */
}`,
      penjelasan: `
Kedua ISR-nya hanya satu baris. Mereka tidak menyalin apa pun. DMA sudah menaruh datanya, dan yang dioper hanya **nomor separuhnya**.

\`siap\` baru dikosongkan **setelah** \`olah\` selesai. Kalau dikosongkan sebelumnya, ISR berikutnya mengira semuanya baik-baik saja, padahal separuh yang sedang dibaca mulai ditimpa.

\`terlewat\` adalah bagian yang sering tidak ditulis orang. Tanpa itu, data yang rusak terlihat seperti "derau". Dengan itu, alatnya bisa berkata: "Aku kehilangan 3 blok sejak pagi."
`
    }
  ],

  kode: {
    c: String.raw`/* Beban prosesor, buffer yang tertimpa, waktu olah yang melonjak, jitter, dan handshaking */
#include <stdio.h>
#include <math.h>
#define N 64
static unsigned benih = 9;                                     /* acak buatan sendiri: hasilnya sama di semua komputer */
static double acak(void) { benih = benih * 1664525u + 1013904223u; return benih / 4294967296.0; }

/* DMA mengisi blok demi blok secara melingkar; tiap cuplikan berisi nomor urutnya. */
static double rusak(int blok, int biasa, int lama, double sering, int banyak) {
    static long b[16 * N]; int cap = blok * N, buruk = 0, diolah = 0; long tulis = 0, sibuk_sampai = 0, baca = 0;
    for (int i = 0; i < cap; i++) b[i] = -1;
    while (diolah < banyak) {
        long minta = (baca + 1) * N; if (minta < sibuk_sampai) minta = sibuk_sampai;
        while (tulis < minta) { b[tulis % cap] = tulis; tulis++; }                  /* menunggu blok penuh */
        long selesai = minta + (acak() < sering ? lama : biasa);
        while (tulis < selesai) { b[tulis % cap] = tulis; tulis++; }                /* selama diolah, DMA jalan terus */
        int ok = 1; for (long i = baca * N; i < (baca + 1) * N; i++) if (b[i % cap] != i) ok = 0;
        buruk += !ok; diolah++; baca++; sibuk_sampai = selesai;
        if (tulis - baca * N >= (long)cap) baca = tulis / N - 1;                     /* tertinggal: lompat ke yang terbaru */
    }
    return 100.0 * buruk / banyak;
}

static double bitguna(double jitter) {                                             /* sinus 1 kHz, 20 ksps, 12 bit */
    double s = 0, d = 0;
    for (int i = 0; i < 20000; i++) {
        double t = i / 20000.0 + jitter * (2 * acak() - 1), x = sin(2 * 3.14159265 * 1000 * i / 20000.0 + 0.3);
        double y = round(sin(2 * 3.14159265 * 1000 * t + 0.3) * 2047) / 2047; s += x * x; d += (y - x) * (y - x);
    }
    return (10 * log10(s / d) - 1.76) / 6.02;
}

static void kirim(const char *n, int cap, int cara) {           /* cara 0: buta, 1: STB/ACK, 2: RTS dengan sisa tempat */
    double t = 0, bebas = 0, tiba[64]; int isi = 0, hilang = 0, tahan = 0; const int B = 20000;
    for (int k = 0; k < B; k++) {
        double layan = acak() < 0.02 ? 120 : 6;
        if (cara == 1) { t += (layan > 10 ? layan : 10) + 2; continue; }
        t += 10;
        for (;;) {                                              /* penerima mengosongkan buffernya sampai saat t */
            while (isi && tiba[0] <= t) { isi--; for (int j = 0; j < isi; j++) tiba[j] = tiba[j + 1]; }
            if (cara == 2) { if (isi >= cap - 4) tahan = 1; if (isi <= cap / 4) tahan = 0; if (tahan) { t += 10; continue; } }
            break;
        }
        if (isi >= cap) { hilang++; continue; }
        bebas = (bebas > t ? bebas : t) + layan; tiba[isi++] = bebas;
    }
    printf("   %-34s hilang %4d dari %d, %3.0f KB per detik\n", n, hilang, B, (B - hilang) / t * 1000);
}

int main(void) {
    printf("1) Prosesor 72 MHz: berapa persen habis untuk mengangkut data?\n");
    double L[] = {1e3, 1e4, 1e5, 1e6, 2e6};
    for (int i = 0; i < 5; i++) { double p = L[i] * 45 / 72e6 * 100; printf("   %7.0f per detik: interupsi tiap data %6.2f%%%s, DMA blok 256 %.2f%%\n", L[i], p, p > 100 ? " (tidak sanggup)" : "", L[i] / 256 * 90 / 72e6 * 100); }

    printf("\n2) Blok 64 cuplikan. Blok yang tertimpa saat diolah\n");
    printf("   satu keranjang, olah 30 satuan waktu:              %5.1f%%\n", rusak(1, 30, 30, 0, 4000));
    printf("   dua keranjang, olah selalu 50:                     %5.1f%%\n", rusak(2, 50, 50, 0, 4000));
    printf("   dua keranjang, biasanya 30, kadang (5%%) 150:       %5.1f%%   <- rata-ratanya hanya 36\n", rusak(2, 30, 150, 0.05, 4000));
    printf("   delapan keranjang, biasanya 30, kadang 150:        %5.1f%%\n", rusak(8, 30, 150, 0.05, 4000));
    printf("   delapan keranjang, olah selalu 70 (terlalu lambat):%5.1f%%\n", rusak(8, 70, 70, 0, 4000));

    printf("\n3) ADC 12 bit, sinyal 1 kHz. Bit yang benar-benar berguna\n  ");
    double J[] = {0, 0.1e-6, 1e-6, 5e-6};
    for (int i = 0; i < 4; i++) printf(" jitter %.1f us: %.1f bit;", J[i] * 1e6, bitguna(J[i]));

    printf("\n\n4) Pengirim 100 KB per detik, penerima biasanya 6 us, tetapi 2%% kali berhenti 120 us\n");
    kirim("tanpa isyarat, tempat 1", 1, 0); kirim("tanpa isyarat, tempat 16", 16, 0); kirim("STB/ACK setiap data", 1, 1); kirim("RTS/CTS, tempat 16", 16, 2);
    return 0;
}`
  },

  output: `1) Prosesor 72 MHz: berapa persen habis untuk mengangkut data?
      1000 per detik: interupsi tiap data   0.06%, DMA blok 256 0.00%
     10000 per detik: interupsi tiap data   0.62%, DMA blok 256 0.00%
    100000 per detik: interupsi tiap data   6.25%, DMA blok 256 0.05%
   1000000 per detik: interupsi tiap data  62.50%, DMA blok 256 0.49%
   2000000 per detik: interupsi tiap data 125.00% (tidak sanggup), DMA blok 256 0.98%

2) Blok 64 cuplikan. Blok yang tertimpa saat diolah
   satu keranjang, olah 30 satuan waktu:              100.0%
   dua keranjang, olah selalu 50:                       0.0%
   dua keranjang, biasanya 30, kadang (5%) 150:         4.9%   <- rata-ratanya hanya 36
   delapan keranjang, biasanya 30, kadang 150:          0.0%
   delapan keranjang, olah selalu 70 (terlalu lambat): 15.0%

3) ADC 12 bit, sinyal 1 kHz. Bit yang benar-benar berguna
   jitter 0.0 us: 12.1 bit; jitter 0.1 us: 10.9 bit; jitter 1.0 us: 7.8 bit; jitter 5.0 us: 5.5 bit;

4) Pengirim 100 KB per detik, penerima biasanya 6 us, tetapi 2% kali berhenti 120 us
   tanpa isyarat, tempat 1            hilang 3696 dari 20000,  82 KB per detik
   tanpa isyarat, tempat 16           hilang  636 dari 20000,  97 KB per detik
   STB/ACK setiap data                hilang    0 dari 20000,  71 KB per detik
   RTS/CTS, tempat 16                 hilang    0 dari 20000,  92 KB per detik`,

  proyek: [
    {
      nama: 'Ular yang tidak pernah terlihat setengah jadi (game Java Swing, PBO)',
      isi: `Di game ular, setiap langkah menghapus layar lalu menggambar papan, ular, dan makanannya satu per satu. Tetapi pemain tidak pernah melihat papan kosong atau ular tanpa kepala. Kenapa?

Karena Swing memakai **buffer ganda** tanpa diminta. Semua gambar dibuat dulu di gambar tersembunyi. Setelah selesai, hasilnya disalin ke layar sekaligus. Mata hanya pernah melihat gambar yang utuh, persis seperti program pengolah yang hanya pernah melihat separuh buffer yang sudah penuh.

Perbandingannya juga menunjukkan bedanya. Di game, kalau komputernya terlambat, satu gambar dilewati dan tidak ada yang keberatan. Di perekam suara, blok yang terlewat menjadi bunyi "klik" yang tersimpan selamanya. Karena itu game boleh **membuang** yang terlambat, sedangkan perekam harus menyediakan buffer untuk keterlambatan terburuknya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengolah data di dalam ISR DMA.', kenapa: 'Interupsi lain tertunda, dan separuh berikutnya terlewat.', benar: 'ISR hanya mengoper nomor separuhnya.' },
    { salah: 'Menghitung buffer dari waktu olah rata-rata.', kenapa: 'Satu jeda kartu SD 200 ms menimpanya.', benar: 'Pakai jeda terlama yang pernah terukur, dikali dua.' },
    { salah: `Memicu ADC dari perulangan dengan \`delay\`.`, kenapa: 'Jaraknya maju mundur, dan ketelitiannya hilang.', benar: 'Timer sebagai pemicu.' },
    { salah: 'Tidak menghitung overrun.', kenapa: 'Data yang rusak dikira derau.', benar: 'Satu penghitung, dan tampilkan.' }
  ],

  analogi: `Bayangkan **mencuci piring di pesta** dengan dua bak.

Satu bak sedang kamu cuci, satu bak diisi tamu. Begitu bakmu selesai, tukar. Selama tamunya wajar, cara ini tidak pernah menumpuk.

Lalu makanan penutup keluar, dan 50 piring datang bersamaan. Dua bak tidak cukup. Kamu butuh meja di sebelahnya, atau keberanian untuk berkata: "Tunggu sebentar." Meja itu buffer. Kalimat itu handshaking.`,

  latihan: [
    'Mikrofon 16.000 cuplikan per detik, 16 bit. Kartu SD bisa berhenti 250 ms. Berapa byte buffer minimalnya? Berapa kalau diberi cadangan dua kali?',
    'Separuh buffer berisi 256 cuplikan pada 48.000 per detik. Berapa lama waktu olah yang tersedia, dan berapa siklus pada 72 MHz?',
    'Penerima menaikkan "berhenti" saat buffer 64 byte terisi 60. Pengirim baru berhenti setelah 6 byte lagi. Apa yang terjadi, dan berapa batas yang benar?',
    'Tulis penerima pesan GPS dari buffer DMA melingkar: kenali ujung pesan dari jeda, dan tangani pesan yang terpotong di ujung buffer.',
    'Rancang perekam suara burung di hutan: 24 jam, 1 mikrofon, kartu SD, baterai. Hitung aliran datanya dan tentukan pembagian kerjanya.'
  ],
  kunci: [
    {
      petunjuk: 'Deras × jeda.',
      jawab: `16.000 × 2 × 0,25 = **8.000 byte**

Cadangan dua kali: **16.000 byte**. AVR dengan RAM 2 KB langsung gugur.`
    },
    {
      petunjuk: '256 dibagi laju cupliknya.',
      jawab: `256/48.000 = **5,33 ms**

5,33 ms × 72 MHz = **384.000 siklus**, atau 1.500 siklus per cuplikan`
    },
    {
      petunjuk: '60 + 6 = 66.',
      jawab: `Dua byte **hilang** setiap kali.

Batasnya paling tinggi 64 − 6 = **58**, praktiknya 48 (tiga perempat). Pengirim dilanjutkan di sekitar 16, supaya tidak berhenti dan jalan terus-menerus.`
    },
    {
      petunjuk: 'Simpan posisi baca terakhir. Posisi tulis diketahui dari sisa hitungan DMA. Kalau posisi tulis lebih kecil, datanya melingkar.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <string.h>
#include <stdint.h>
#define B 48
static char dma[B]; static int tulis_, baca_; static unsigned rusak_, baik_;
static void dma_terima(const char *s) { while (*s) { dma[tulis_] = *s++; tulis_ = (tulis_ + 1) % B; } }     /* pekerjaan perangkat keras */

static int periksa(const char *p, int n) {                       /* $isi*XX : XOR dari isi */
    if (n < 5 || p[0] != '$') return 0;
    const char *b = memchr(p, '*', (size_t)n); if (!b || p + n - b < 3) return 0;
    uint8_t x = 0; for (const char *q = p + 1; q < b; q++) x ^= (uint8_t)*q;
    unsigned v; return sscanf(b + 1, "%2x", &v) == 1 && v == x;
}
static void jalur_diam(void) {                                   /* interupsi: kabel diam selama satu huruf */
    char pesan[B + 1]; int n = 0, lipat = tulis_ < baca_;
    while (baca_ != tulis_) { pesan[n++] = dma[baca_]; baca_ = (baca_ + 1) % B; }
    pesan[n] = 0; int ok = periksa(pesan, n); if (ok) baik_++; else rusak_++;
    printf("%-34s %2d huruf%s %s\\n", pesan, n, lipat ? ", melingkar," : ",", ok ? "benar" : "DITOLAK");
}
int main(void) {
    const char *isi[] = {"GPGGA,0915,07S,110E,8", "GPVTG,54,T,5.5,N", "GPGGA,0916,07S,110E,9"};
    for (int i = 0; i < 3; i++) {
        char s[B]; uint8_t x = 0; for (const char *q = isi[i]; *q; q++) x ^= (uint8_t)*q;
        snprintf(s, sizeof s, "$%s*%02X", isi[i], x); dma_terima(s); jalur_diam();
    }
    dma_terima("$GPGGA,0917,07S,1?0E,9*5C"); jalur_diam();       /* satu huruf berubah di jalan */
    printf("baik %u, ditolak %u\\n", baik_, rusak_);
    return 0;
}`,
      keluaran: `$GPGGA,0915,07S,110E,8*42          25 huruf, benar
$GPVTG,54,T,5.5,N*67               20 huruf, benar
$GPGGA,0916,07S,110E,9*40          25 huruf, melingkar, benar
$GPGGA,0917,07S,1?0E,9*5C          25 huruf, DITOLAK
baik 3, ditolak 1`,
      catatan: `Prosesornya bangun **empat kali**, bukan seratus kali. Pesan yang melingkar disambung saat disalin, dan huruf yang rusak tertangkap oleh angka pemeriksanya.

Buffernya harus lebih besar daripada pesan terpanjang ditambah yang datang selama kamu menyalin.`
    },
    {
      petunjuk: 'Hitung dulu berapa besar sehari. Angka itu menentukan segalanya.',
      jawab: `**Aliran data**: 32.000 cuplikan per detik (burung bersuara sampai sekitar 12 kHz) × 2 byte = 64 KB per detik = **5,5 GB per hari**. Kartu 64 GB cukup untuk 11 hari.

**Rantainya**

1. Mikrofon I2S digital: tidak ada ADC dalam chip, jadi tidak ada dengungnya
2. DMA melingkar, 8 blok × 4 KB = 32 KB = **0,5 detik**. Itu dua kali jeda terpanjang kartu SD
3. Tugas penulis: bangun setiap blok penuh, tulis 4 KB yang rata dengan sektor kartunya
4. Prosesor **tidur** di antara blok. DMA dan I2S tetap jalan

**Berkas**: satu berkas per 10 menit, bernama waktu. Listrik yang putus hanya merusak berkas terakhir. Ruang berkasnya dipesan di awal, supaya kartunya tidak berhenti lama mencari tempat.

**Kejujuran data**: nomor urut blok dan jumlah overrun ditulis di akhir setiap berkas. Peneliti berhak tahu bahwa ada 2 detik yang hilang.

**Baterai**: sekitar 15 mA prosesor + 10 mA rata-rata kartu + 1 mA mikrofon = 26 mA. Sehari 620 mAh. Tiga sel 18650 cukup untuk sekitar dua minggu.

**Menghemat**: rekam 10 menit setiap setengah jam, atau hanya subuh dan petang. Tanyakan penelitinya. Sering kali yang dibutuhkan memang hanya jam 5 sampai 8 pagi.`
    }
  ]
});
