/* ============================================================
   pelajaran.js — pelajaran di halaman Terminal.

   { id, judul, kelompok, ket, topik: [id topik], langkah }
   siap    : perintah shell yang dijalankan dulu, tanpa ditampilkan
   router  : perintah MikroTik yang dijalankan dulu
   mode    : 'mikrotik' atau 'mysql' kalau pelajarannya dimulai di sana
   langkah : { t: penjelasan, p: perintah, c: pola lain yang juga
              diterima, gagal: true kalau perintahnya memang ditolak }

   Topik yang disebut mendapat kotak "Buka terminal" di halamannya
   (lewat DAFTAR.terminal, dibuat `node tools/buat-daftar.js`).
   Semua langkah dijalankan `node tools/uji-terminal.js`.
   ============================================================ */
const PELAJARAN = [
  /* ---------- Linux ---------- */
  { id: 'berkas-folder', judul: 'Berkas dan folder', kelompok: 'Linux', topik: ['so-berkas-disk'],
    ket: 'Berpindah folder, membuat berkas, menyalin, dan menghapus. Ini yang paling sering dipakai.',
    langkah: [
      { t: 'Lihat dulu kamu ada di folder mana.', p: 'pwd' },
      { t: 'Lihat isinya. Pilihan `-l` menampilkan rinciannya, `-a` juga yang tersembunyi.', p: 'ls -la', c: /^ls -(la|al|l -a|a -l)$/ },
      { t: 'Baca sebuah berkas.', p: 'cat baca-aku.txt' },
      { t: 'Buat folder baru.', p: 'mkdir catatan' },
      { t: 'Masuk ke folder itu.', p: 'cd catatan' },
      { t: 'Tulis ke berkas. Tanda `>` membuat berkas baru, dan **menimpa** kalau berkasnya sudah ada.', p: 'echo "belajar terminal" > hari-ini.txt', c: /^echo .+ > ?\S+$/ },
      { t: 'Tanda `>>` menambah di baris terakhir tanpa menghapus isi lama.', p: 'echo "ternyata tidak sulit" >> hari-ini.txt', c: /^echo .+ >> ?\S+$/ },
      { t: 'Periksa hasilnya. Coba juga tekan Tab setelah mengetik `cat ha`.', p: 'cat hari-ini.txt' },
      { t: 'Salin berkasnya.', p: 'cp hari-ini.txt cadangan.txt' },
      { t: 'Ganti namanya. `mv` dipakai untuk memindah sekaligus mengganti nama.', p: 'mv cadangan.txt salinan.txt' },
      { t: 'Hapus salinannya. Di terminal tidak ada Recycle Bin, jadi yang dihapus langsung hilang.', p: 'rm salinan.txt' },
      { t: 'Naik satu folder.', p: 'cd ..' },
      { t: 'Lihat susunan semuanya.', p: 'tree' }
    ] },
  { id: 'teks-log', judul: 'Membaca log dengan pipa', kelompok: 'Linux', topik: ['forensik-timeline', 'so-ipc'],
    ket: 'Tanda `|` mengirim keluaran satu perintah ke perintah berikutnya. Dengan begitu log ribuan baris bisa diringkas dalam satu baris perintah.',
    langkah: [
      { t: 'Lihat lima baris pertama log web server.', p: 'head -5 log/akses.log', c: /^head (-n ?)?-?\d+ log\/akses\.log$/ },
      { t: 'Hitung jumlah barisnya.', p: 'wc -l log/akses.log' },
      { t: 'Cari permintaan yang gagal (kode 404).', p: 'grep " 404 " log/akses.log' },
      { t: 'Ambil alamat IP saja, yaitu kolom pertama.', p: "awk '{print $1}' log/akses.log" },
      { t: 'Hitung berapa kali setiap alamat muncul. `uniq` hanya menggabungkan baris yang bersebelahan, jadi harus di-`sort` dulu.', p: "awk '{print $1}' log/akses.log | sort | uniq -c" },
      { t: 'Urutkan dari yang terbanyak dan ambil tiga teratas.', p: "awk '{print $1}' log/akses.log | sort | uniq -c | sort -rn | head -3" },
      { t: 'Sekarang log masuk. Berkas ini hanya boleh dibaca root, jadi perintahnya ditolak.', p: 'grep "Failed password" /var/log/auth.log', gagal: true },
      { t: 'Ulangi dengan `sudo`, lalu hitung percobaan masuk yang gagal.', p: 'sudo grep -c "Failed password" /var/log/auth.log' }
    ] },
  { id: 'izin', judul: 'Izin berkas dan pengguna', kelompok: 'Linux', topik: ['so-linux-hak-akses', 'kaminfo-identitas'],
    ket: 'Setiap berkas punya pemilik, grup, dan tiga kelompok izin: baca (`r`), tulis (`w`), jalankan (`x`).',
    langkah: [
      { t: 'Lihat izin berkas di folder skrip. Sepuluh huruf di kiri itulah izinnya.', p: 'ls -l skrip' },
      { t: 'Coba jalankan. Izin `x` belum ada, jadi ditolak.', p: './skrip/sapa.sh Ani', gagal: true },
      { t: 'Beri izin jalan untuk pemiliknya (`u` artinya user).', p: 'chmod u+x skrip/sapa.sh', c: /^chmod (u?\+x|7\d\d) skrip\/sapa\.sh$/ },
      { t: 'Jalankan lagi.', p: './skrip/sapa.sh Ani', c: /^\.\/skrip\/sapa\.sh/ },
      { t: 'Izin juga bisa ditulis sebagai angka: r=4, w=2, x=1. Jadi 640 berarti `rw-r-----`.', p: 'chmod 640 tugas/nilai.csv' },
      { t: 'Periksa angkanya.', p: 'stat -c "%a %n" tugas/nilai.csv', c: /^(stat .*|ls -l) tugas(\/nilai\.csv)?$/ },
      { t: 'Berkas sandi hanya boleh dibaca root.', p: 'cat /etc/shadow', gagal: true },
      { t: 'Tambah pengguna baru sekalian folder rumahnya.', p: 'sudo useradd -m budi' },
      { t: 'Serahkan laporan kepada budi.', p: 'sudo chown budi:budi tugas/laporan.txt' },
      { t: 'Coba tambahkan isi ke laporan itu. Kamu bukan pemiliknya lagi, jadi ditolak.', p: 'echo "tambahan" >> tugas/laporan.txt', c: /^echo .+ >>? ?tugas\/laporan\.txt$/, gagal: true },
      { t: 'Cari program yang selalu berjalan sebagai root (SUID). Daftar ini yang pertama diperiksa saat mengaudit server.', p: 'find / -perm -4000 2>/dev/null' }
    ] },
  { id: 'proses', judul: 'Proses, layanan, dan memori', kelompok: 'Linux', topik: ['so-proses-thread', 'so-penjadwalan', 'so-memori', 'so-kernel-syscall'],
    ket: 'Melihat apa yang sedang berjalan di komputer, lalu menghentikan yang tidak perlu.',
    langkah: [
      { t: 'Lihat versi kernelnya.', p: 'uname -r', c: /^uname( -\w+)?$/ },
      { t: 'Lihat semua proses.', p: 'ps aux' },
      { t: 'Jalankan sesuatu di belakang. Tanda `&` membuat terminal bisa langsung dipakai lagi.', p: 'sleep 300 &', c: /^sleep \d+ ?&$/ },
      { t: 'Lihat pekerjaan yang berjalan di belakang.', p: 'jobs' },
      { t: 'Hentikan. `%1` artinya pekerjaan nomor 1.', p: 'kill %1', c: /^kill( -\w+)? (%\d+|\d+)$/ },
      { t: 'Lihat proses yang paling sibuk.', p: 'top -bn1', c: /^(top|htop)\b/ },
      { t: 'Lihat pemakaian memori. Yang perlu dilihat adalah kolom `available`, bukan `free`.', p: 'free -h' },
      { t: 'Periksa layanan SSH.', p: 'systemctl status ssh' },
      { t: 'Menghentikan layanan butuh root.', p: 'sudo systemctl stop ssh' },
      { t: 'Nyalakan lagi.', p: 'sudo systemctl start ssh', c: /^sudo systemctl (re)?start ssh$/ },
      { t: 'Baca catatannya.', p: 'journalctl -u ssh' }
    ] },
  { id: 'shell-skrip', judul: 'Menulis shell script', kelompok: 'Linux', topik: ['so-shell-skrip'],
    ket: 'Kumpulan perintah yang sama setiap hari lebih enak disimpan jadi satu berkas.',
    langkah: [
      { t: 'Variabel ditulis tanpa spasi di sekitar tanda sama dengan.', p: 'nama="Ani"', c: /^\w+=\S+/ },
      { t: 'Pakai isinya dengan tanda `$`.', p: 'echo "Halo, $nama"', c: /^echo .*\$/ },
      { t: 'Ulangi sesuatu untuk setiap berkas.', p: 'for f in tugas/*; do echo "ada: $f"; done', c: /^for .+ done$/ },
      { t: 'Buat skrip. Setelah menekan Enter, tanda `>` berarti terminal masih menunggu sampai baris `AKHIR`.', p: "cat > cadang.sh <<'AKHIR'\n#!/usr/bin/env bash\nset -euo pipefail\nif (( $# != 1 )); then echo \"Pemakaian: $0 folder\" >&2; exit 2; fi\ntar -czf \"$1.tar.gz\" \"$1\"\necho \"tersimpan: $1.tar.gz\"\nAKHIR", c: /^cat > cadang\.sh/ },
      { t: 'Beri izin jalan.', p: 'chmod +x cadang.sh', c: /^chmod \S+ cadang\.sh$/ },
      { t: 'Jalankan tanpa argumen. Skripnya menolak dan memberi tahu cara pakainya.', p: './cadang.sh', gagal: true },
      { t: 'Kode keluar perintah terakhir ada di `$?`. Nol berarti berhasil.', p: 'echo $?' },
      { t: 'Sekarang dengan argumen yang benar.', p: './cadang.sh tugas' },
      { t: 'Lihat isi arsipnya tanpa membukanya.', p: 'tar -tzf tugas.tar.gz' },
      { t: 'Jadwalkan setiap hari pukul 02.30.', p: 'echo "30 2 * * * /home/mahasiswa/cadang.sh tugas" | crontab -', c: /crontab/ },
      { t: 'Periksa jadwalnya.', p: 'crontab -l' }
    ] },
  { id: 'cadangan', judul: 'Disk, arsip, dan sidik jari berkas', kelompok: 'Linux', topik: ['iti-penyimpanan', 'audit-kontinuitas', 'forensik-bukti-digital', 'kripto-hash'],
    ket: 'Cadangan yang belum pernah dipulihkan belum bisa disebut cadangan. Di sini kamu membuat, merusak, lalu membuktikannya.',
    langkah: [
      { t: 'Lihat ruang disk.', p: 'df -h' },
      { t: 'Lihat ukuran setiap folder.', p: 'du -sh *', c: /^du\b/ },
      { t: 'Catat sidik jari semua berkas di folder tugas.', p: 'sha256sum tugas/*.* > sidik.txt', c: /^sha256sum .+> ?sidik\.txt$/ },
      { t: 'Bungkus foldernya menjadi satu arsip.', p: 'tar -czf tugas.tar.gz tugas' },
      { t: 'Ubah satu berkas seolah-olah rusak.', p: 'echo "rusak" >> tugas/nilai.csv', c: /tugas\/nilai\.csv$/ },
      { t: 'Bandingkan dengan sidik jarinya. Satu huruf saja yang berubah langsung ketahuan.', p: 'sha256sum -c sidik.txt', gagal: true },
      { t: 'Pulihkan dari arsip.', p: 'tar -xzf tugas.tar.gz' },
      { t: 'Periksa lagi. Sekarang semuanya harus OK.', p: 'sha256sum -c sidik.txt' }
    ] },
  { id: 'kompilasi', judul: 'Dari kode C menjadi program', kelompok: 'Linux', topik: ['so-kompilasi-linker'],
    ket: 'Perintah `gcc` sebenarnya mengerjakan empat tahap. Di sini tahapnya dijalankan satu per satu. Compiler-nya sungguhan dan berjalan di server Compiler Explorer, jadi butuh internet.', server: true,
    siap: "mkdir -p kompilasi && cd kompilasi && printf 'int kuadrat(int x);\\nint kuadrat(int x) { return x * x; }\\n' > hitung.c && printf '#include <stdio.h>\\nint kuadrat(int x);\\nint main(void) {\\n    printf(\"%%d\\\\n\", kuadrat(9));\\n    return 0;\\n}\\n' > main.c",
    langkah: [
      { t: 'Ada dua berkas kode. `main.c` memanggil fungsi yang ditulis di `hitung.c`.', p: 'cat main.c hitung.c', c: /^cat .*main\.c/ },
      { t: 'Ubah masing-masing menjadi object file, belum digabung.', p: 'gcc -c main.c hitung.c' },
      { t: 'Lihat simbolnya. `U` artinya fungsi itu dipanggil tetapi isinya belum ada.', p: 'nm main.o' },
      { t: 'Coba gabungkan tanpa `hitung.o`. Yang mengeluh di sini linker, bukan compiler.', p: 'gcc main.o -o program', gagal: true },
      { t: 'Gabungkan keduanya.', p: 'gcc main.o hitung.o -o program', c: /^gcc .*main\.[oc].*-o/ },
      { t: 'Jalankan.', p: './program', c: /^\.\/\w+$/ }
    ] },

  /* ---------- Git ---------- */
  { id: 'git-dasar', judul: 'Git: mencatat perubahan', kelompok: 'Git', topik: ['rpl-konfigurasi'],
    ket: 'Git menyimpan setiap versi kodemu. Kalau besok ada yang rusak, kamu bisa kembali ke hari ini.',
    langkah: [
      { t: 'Buat folder proyek dan masuk ke dalamnya.', p: 'mkdir toko && cd toko', c: /^mkdir .+&& cd / },
      { t: 'Jadikan folder ini repositori Git.', p: 'git init' },
      { t: 'Beri tahu Git siapa kamu. Ini cukup sekali per komputer.', p: 'git config --global user.name "Ani" && git config --global user.email "ani@contoh.id"', c: /^git config .*user\.(name|email)/ },
      { t: 'Buat berkas pertama.', p: 'echo "# Toko" > README.md', c: /README\.md$/ },
      { t: 'Lihat keadaannya. Berkasnya masih *untracked*, belum diikuti Git.', p: 'git status' },
      { t: 'Pilih berkas yang akan dicatat.', p: 'git add README.md', c: /^git add (README\.md|\.|-A)$/ },
      { t: 'Catat dengan pesan yang menjelaskan alasannya.', p: 'git commit -m "Mulai proyek"', c: /^git commit -m / },
      { t: 'Ubah berkasnya.', p: 'echo "Jual kopi dan teh" >> README.md', c: />> ?README\.md$/ },
      { t: 'Lihat apa yang berubah sejak catatan terakhir.', p: 'git diff' },
      { t: 'Catat lagi. `-am` sama dengan add untuk berkas yang sudah diikuti, lalu commit.', p: 'git commit -am "Jelaskan isi toko"', c: /^git commit -(am|a -m) / },
      { t: 'Lihat riwayatnya.', p: 'git log --oneline', c: /^git log/ }
    ] },
  { id: 'git-cabang', judul: 'Git: cabang dan konflik', kelompok: 'Git', topik: ['rpl-konfigurasi'],
    ket: 'Dua orang mengubah baris yang sama. Git tidak bisa menebak mana yang benar, jadi kamu yang memutuskan.',
    siap: 'mkdir -p warung && cd warung && git init -q && git config user.name Ani && git config user.email ani@contoh.id && printf "kopi 10000\\nteh 5000\\n" > harga.txt && git add . && git commit -qm "Harga awal"',
    langkah: [
      { t: 'Lihat harga yang sekarang.', p: 'cat harga.txt' },
      { t: 'Buat cabang baru dan pindah ke sana.', p: 'git switch -c diskon', c: /^git (switch -c|checkout -b) diskon$/ },
      { t: 'Turunkan harga kopi di cabang ini.', p: "sed -i 's/kopi 10000/kopi 8000/' harga.txt", c: /harga\.txt$/ },
      { t: 'Catat.', p: 'git commit -am "Diskon kopi"', c: /^git commit / },
      { t: 'Kembali ke cabang utama. Harganya kembali seperti semula.', p: 'git switch main', c: /^git (switch|checkout) main$/ },
      { t: 'Di sini harga kopi malah naik.', p: "sed -i 's/kopi 10000/kopi 12000/' harga.txt", c: /harga\.txt$/ },
      { t: 'Catat juga.', p: 'git commit -am "Kopi naik"', c: /^git commit / },
      { t: 'Gabungkan. Baris yang sama berubah di dua cabang, jadi terjadi konflik.', p: 'git merge diskon', gagal: true },
      { t: 'Lihat tandanya. Bagian atas milik cabang ini, bagian bawah dari `diskon`.', p: 'cat harga.txt' },
      { t: 'Putuskan: tulis isi yang benar tanpa tanda-tanda itu. Bisa juga lewat `nano harga.txt`.', p: 'printf "kopi 9000\\nteh 5000\\n" > harga.txt', c: /harga\.txt$/ },
      { t: 'Tandai selesai, lalu catat penggabungannya.', p: 'git add harga.txt && git commit -m "Gabungkan diskon"', c: /git (add|commit)/ },
      { t: 'Lihat bentuk riwayatnya.', p: 'git log --oneline --graph --all', c: /^git log .*--graph/ }
    ] },
  { id: 'git-batal', judul: 'Git: membatalkan dan mencari penyebab', kelompok: 'Git', topik: ['rpl-konfigurasi', 'ukpl-cacat'],
    ket: 'Tiga cara membatalkan sesuai keadaannya, lalu mencari commit mana yang merusak program.',
    siap: 'mkdir -p kasir && cd kasir && git init -q && git config user.name Ani && git config user.email ani@contoh.id && for i in 1 2 3 4 5 6 7 8; do if [ $i -lt 6 ]; then echo "total=benar" > hitung.txt; else echo "total=salah" > hitung.txt; fi; echo "versi $i" > versi.txt; git add . && git commit -qm "Versi $i"; done',
    langkah: [
      { t: 'Lihat riwayatnya. Ada delapan versi.', p: 'git log --oneline' },
      { t: 'Rusak sebuah berkas.', p: 'echo "tidak sengaja" > versi.txt', c: /versi\.txt$/ },
      { t: 'Belum di-commit? Kembalikan dengan `restore`.', p: 'git restore versi.txt', c: /^git (restore|checkout --) versi\.txt$/ },
      { t: 'Hitungannya sekarang salah, padahal dulu benar. Cari versi yang merusaknya dengan `bisect`.', p: 'git bisect start' },
      { t: 'Versi sekarang salah.', p: 'git bisect bad' },
      { t: 'Tujuh versi lalu masih benar.', p: 'git bisect good HEAD~7', c: /^git bisect good \S+$/ },
      { t: 'Biarkan Git yang mencoba. Perintah ini berhasil kalau hitungannya benar.', p: 'git bisect run grep -q benar hitung.txt', c: /^git bisect run / },
      { t: 'Selesai, kembali ke versi terbaru.', p: 'git bisect reset' },
      { t: 'Batalkan sebuah commit dengan membuat commit kebalikannya. Ini aman untuk kode yang sudah di-push.', p: 'git revert --no-edit HEAD', c: /^git revert/ },
      { t: '`reflog` mencatat semua yang pernah kamu lakukan, termasuk yang sudah tidak ada di `git log`.', p: 'git reflog' }
    ] },
  { id: 'git-github', judul: 'Git: mengirim ke GitHub', kelompok: 'Git', topik: ['rpl-cicd-rekayasa-balik', 'rpl-konfigurasi'],
    ket: 'Alur kerja kelompok: cabang, push, lalu pull request. Repositori jauhnya tiruan, jadi tidak ada yang benar-benar terkirim.',
    siap: 'mkdir -p kelompok && cd kelompok && git init -q && git config user.name Ani && git config user.email ani@contoh.id && echo "# Kelompok" > README.md && git add . && git commit -qm "Mulai"',
    langkah: [
      { t: 'Sambungkan dengan repositori di GitHub.', p: 'git remote add origin https://github.com/contoh/kelompok.git', c: /^git remote add origin \S+$/ },
      { t: 'Kirim. `-u` cukup sekali; setelahnya cukup `git push`.', p: 'git push -u origin main' },
      { t: 'Kerjakan fitur di cabang sendiri, jangan langsung di `main`.', p: 'git switch -c fitur-login', c: /^git (switch -c|checkout -b) \S+$/ },
      { t: 'Buat perubahan dan catat.', p: 'echo "login" > login.txt && git add . && git commit -m "Tambah login"', c: /git commit/ },
      { t: 'Kirim cabangnya. Di GitHub sungguhan, setelah ini kamu membuka pull request.', p: 'git push -u origin fitur-login', c: /^git push/ },
      { t: 'Setelah disetujui, gabungkan ke `main`.', p: 'git switch main && git merge fitur-login', c: /git merge/ },
      { t: 'Beri tanda versi rilis.', p: 'git tag v1.0', c: /^git tag / },
      { t: 'Kirim beserta tandanya.', p: 'git push origin main --tags', c: /^git push/ },
      { t: 'Begini cara temanmu mengambil semuanya.', p: 'cd .. && git clone https://github.com/contoh/kelompok.git salinan', c: /git clone / }
    ] },

  /* ---------- Jaringan ---------- */
  { id: 'jaringan', judul: 'Memeriksa jaringan', kelompok: 'Jaringan', topik: ['jarkom-osi-tcpip', 'jarkom-server-dns-web-mail', 'jarkom-tcp-udp', 'pti-jaringan'],
    ket: 'Internet mati? Periksa dari bawah: alamat, sambungan ke gerbang, nama situs, lalu porta.',
    langkah: [
      { t: 'Punya alamat IP atau belum?', p: 'ip a', c: /^ip (a|addr|address)( show)?$/ },
      { t: 'Lewat mana paket keluar? Lihat baris `default`.', p: 'ip r', c: /^ip (r|route)$/ },
      { t: 'Gerbangnya menjawab?', p: 'ping -c 3 192.168.56.1', c: /^ping .*192\.168\.56\.1$/ },
      { t: 'Bagaimana dengan komputer di luar?', p: 'ping -c 3 8.8.8.8', c: /^ping .*\d$/ },
      { t: 'Kalau alamat bisa tetapi nama tidak, masalahnya di DNS.', p: 'nslookup example.com', c: /^(nslookup|dig|host) / },
      { t: 'Lihat jalur yang dilewati.', p: 'traceroute example.com', c: /^(traceroute|tracepath) / },
      { t: 'Lihat porta yang terbuka di komputermu.', p: 'ss -tln', c: /^(ss|netstat) / },
      { t: 'Pasang web server.', p: 'sudo apt install nginx', c: /^sudo apt(-get)? install (-y )?nginx$/ },
      { t: 'Minta kepalanya saja. Kode 200 berarti berhasil.', p: 'curl -I http://localhost', c: /^curl .*localhost/ },
      { t: 'Buka halamannya.', p: 'buka http://localhost', c: /^(buka|xdg-open) / },
      { t: 'Matikan server, lalu minta lagi. Bacalah pesan galatnya.', p: 'sudo systemctl stop nginx', c: /^sudo systemctl stop nginx$/ },
      { t: 'Sambungannya ditolak karena tidak ada yang menunggu di porta 80.', p: 'curl http://localhost', gagal: true }
    ] },
  { id: 'mikrotik', judul: 'MikroTik: internet untuk satu ruangan', kelompok: 'Jaringan', topik: ['jarkom-mikrotik', 'jarkom-ip-subnetting'], mode: 'mikrotik',
    ket: 'Router kosong, internet di `ether1`, laptop di `ether2`. Ketik `uji` kapan saja untuk memeriksa dari sisi laptop.',
    langkah: [
      { t: 'Lihat porta yang ada.', p: '/interface print' },
      { t: 'Minta alamat dari penyedia internet lewat `ether1`.', p: '/ip dhcp-client add interface=ether1 disabled=no', c: /^\/ip dhcp-client add .*interface=ether1/ },
      { t: 'Periksa. Statusnya harus `bound`.', p: '/ip dhcp-client print' },
      { t: 'Beri alamat untuk sisi laptop.', p: '/ip address add address=192.168.10.1/24 interface=ether2', c: /^\/ip address add .*interface=ether2/ },
      { t: 'Siapkan kumpulan alamat yang akan dibagikan.', p: '/ip pool add name=pool-lan ranges=192.168.10.10-192.168.10.100', c: /^\/ip pool add / },
      { t: 'Nyalakan DHCP server di `ether2`.', p: '/ip dhcp-server add name=dhcp-lan interface=ether2 address-pool=pool-lan disabled=no', c: /^\/ip dhcp-server add / },
      { t: 'Beri tahu laptop siapa gerbangnya dan ke mana bertanya nama situs.', p: '/ip dhcp-server network add address=192.168.10.0/24 gateway=192.168.10.1 dns-server=8.8.8.8', c: /^\/ip dhcp-server network add / },
      { t: 'Periksa. Laptop sudah punya alamat, tetapi belum bisa internetan.', p: 'uji' },
      { t: 'Alamat 192.168.10.x tidak dikenal di internet, jadi harus diterjemahkan (NAT).', p: '/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade', c: /^\/ip firewall nat add .*action=masquerade/ },
      { t: 'Periksa lagi. Sekarang semuanya harus hijau.', p: 'uji' },
      { t: 'Simpan pengaturannya sebagai teks.', p: '/export', c: /export$/ }
    ] },
  { id: 'mikrotik-aturan', judul: 'MikroTik: firewall, rute, dan bandwidth', kelompok: 'Jaringan', topik: ['jarkom-qos', 'jarkom-routing', 'jarkom-mikrotik', 'kaminfo-pertahanan-jaringan'], mode: 'mikrotik',
    ket: 'Routernya sudah tersambung ke internet. Sekarang atur siapa boleh apa.',
    router: ['/ip dhcp-client add interface=ether1 disabled=no', '/ip address add address=192.168.10.1/24 interface=ether2', '/ip pool add name=pool-lan ranges=192.168.10.10-192.168.10.100', '/ip dhcp-server add name=dhcp-lan interface=ether2 address-pool=pool-lan disabled=no', '/ip dhcp-server network add address=192.168.10.0/24 gateway=192.168.10.1 dns-server=8.8.8.8', '/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade'],
    langkah: [
      { t: 'Pastikan laptop sudah bisa internetan.', p: 'uji' },
      { t: 'Lihat tabel rutenya. `D` artinya dibuat otomatis, `A` artinya sedang dipakai.', p: '/ip route print' },
      { t: 'Blokir situs http. Paket yang lewat router ada di rantai `forward`, bukan `input`.', p: '/ip firewall filter add chain=forward protocol=tcp dst-port=80 action=drop log=yes log-prefix=BLOK_HTTP', c: /^\/ip firewall filter add .*dst-port=80/ },
      { t: 'Periksa dari laptop.', p: 'uji' },
      { t: '`drop` membuat pengunjung menunggu lama. `reject` langsung memberi tahu.', p: '/ip firewall filter set [find log-prefix=BLOK_HTTP] action=reject reject-with=tcp-reset', c: /^\/ip firewall filter set .*action=reject/ },
      { t: 'Lihat aturannya.', p: '/ip firewall filter print' },
      { t: 'Batasi kecepatan seluruh ruangan: 5 Mbps naik, 10 Mbps turun.', p: '/queue simple add name=ruangan target=192.168.10.0/24 max-limit=5M/10M', c: /^\/queue simple add .*max-limit=/ },
      { t: 'Buat akun yang hanya bisa melihat.', p: '/user add name=pantau group=read password=contoh-saja', c: /^\/user add .*group=read/ },
      { t: 'Hapus aturan pertama. Nomornya sesuai dengan `print` terakhir.', p: '/ip firewall filter remove 0', c: /^\/ip firewall filter remove / },
      { t: 'Situs http bisa dibuka lagi.', p: 'uji' }
    ] },

  /* ---------- Pemrograman web ---------- */
  { id: 'php-api', judul: 'REST API dengan PHP', kelompok: 'Pemrograman web', topik: ['pemweb2-rest-api', 'pemweb-http', 'pemweb-php-dasar'],
    ket: 'Server PHP di terminal, lalu diminta dengan `curl` seperti aplikasi HP memintanya.', server: true,
    siap: "mkdir -p api && cd api && cat > index.php <<'PHP'\n<?php\nheader('Content-Type: application/json');\n$berkas = __DIR__ . '/buku.json';\n$buku = is_file($berkas) ? json_decode(file_get_contents($berkas), true) : [];\n$metode = $_SERVER['REQUEST_METHOD'];\nif ($metode === 'GET') {\n    echo json_encode($buku);\n} elseif ($metode === 'POST') {\n    $data = json_decode(file_get_contents('php://input'), true);\n    if (empty($data['judul'])) {\n        http_response_code(422);\n        echo json_encode(['galat' => 'judul wajib diisi']);\n        exit;\n    }\n    $buku[] = ['id' => count($buku) + 1, 'judul' => $data['judul']];\n    file_put_contents($berkas, json_encode($buku));\n    http_response_code(201);\n    echo json_encode(end($buku));\n} else {\n    http_response_code(405);\n}\nPHP",
    langkah: [
      { t: 'Baca kodenya dulu.', p: 'cat index.php' },
      { t: 'Nyalakan server bawaan PHP. Di sini servernya otomatis berjalan di belakang.', p: 'php -S localhost:8000', c: /^php -S localhost:\d+/ },
      { t: 'Minta daftar buku. Masih kosong.', p: 'curl http://localhost:8000', c: /^curl .*localhost:\d+/ },
      { t: 'Tambah buku. `-i` menampilkan kode statusnya; 201 berarti dibuat.', p: 'curl -i -X POST -d \'{"judul":"Laskar Pelangi"}\' http://localhost:8000', c: /^curl .*judul.*localhost/ },
      { t: 'Kirim data yang salah. Server menolak dengan 422 dan menyebutkan alasannya.', p: 'curl -i -X POST -d \'{}\' http://localhost:8000', c: /^curl .*(-d|--json) .*localhost/ },
      { t: 'Minta daftarnya lagi.', p: 'curl http://localhost:8000', c: /^curl .*localhost:\d+/ },
      { t: 'Hentikan servernya.', p: 'kill %1', c: /^kill /}
    ] },
  { id: 'laravel', judul: 'Laravel: rute dan controller', kelompok: 'Pemrograman web', topik: ['pemweb2-laravel-rute', 'pemweb-mvc'],
    ket: 'Memulai proyek Laravel dari nol. Laravel di sini tiruan: `artisan` membuat berkasnya sungguhan, tetapi jawabannya hanya untuk rute sederhana.',
    langkah: [
      { t: 'Buat proyek baru.', p: 'composer create-project laravel/laravel toko', c: /^composer create-project laravel\/laravel \S+$/ },
      { t: 'Masuk ke foldernya.', p: 'cd toko', c: /^cd \S+$/ },
      { t: 'Semua alamat situs didaftarkan di sini.', p: 'cat routes/web.php' },
      { t: 'Buat controller lengkap dengan tujuh fungsinya.', p: 'php artisan make:controller ProdukController --resource', c: /^php artisan make:controller \w+/ },
      { t: 'Lihat hasilnya.', p: 'cat app/Http/Controllers/ProdukController.php', c: /^cat app\/Http\/Controllers\// },
      { t: 'Daftarkan. Satu baris ini membuat tujuh rute.', p: 'echo "Route::resource(\'produk\', App\\Http\\Controllers\\ProdukController::class);" >> routes/web.php', c: /routes\/web\.php$/ },
      { t: 'Tambah satu rute yang langsung menjawab.', p: 'echo "Route::get(\'/halo\', function () { return \'Halo dari Laravel\'; });" >> routes/web.php', c: /routes\/web\.php$/ },
      { t: 'Periksa semua rutenya.', p: 'php artisan route:list' },
      { t: 'Nyalakan servernya.', p: 'php artisan serve' },
      { t: 'Coba buka.', p: 'curl http://localhost:8000/halo', c: /^(curl|buka) .*8000/ },
      { t: 'Kirim formulir tanpa token. Laravel menolaknya dengan 419, dan itulah gunanya `@csrf`.', p: 'curl -i -X POST http://localhost:8000/produk', c: /^curl .*POST.*produk/ }
    ] },
  { id: 'laravel-data', judul: 'Laravel: model dan migrasi', kelompok: 'Pemrograman web', topik: ['pemweb2-laravel-data'],
    ket: 'Bentuk tabel ditulis sebagai kode, jadi semua anggota kelompok punya basis data yang sama.',
    siap: 'composer create-project laravel/laravel gudang > /dev/null && cd gudang',
    langkah: [
      { t: 'Buat model sekalian migrasinya.', p: 'php artisan make:model Barang -m', c: /^php artisan make:model \w+ -\w*m/ },
      { t: 'Migrasinya ada di sini. Namanya diawali tanggal supaya urutannya tetap.', p: 'ls database/migrations' },
      { t: 'Lihat isinya. Tambahkan kolommu di dalam `Schema::create`.', p: 'cat database/migrations/*_create_barangs_table.php', c: /^(cat|nano) database\/migrations\// },
      { t: 'Lihat mana yang belum dijalankan.', p: 'php artisan migrate:status' },
      { t: 'Jalankan.', p: 'php artisan migrate' },
      { t: 'Salah? Mundur satu langkah.', p: 'php artisan migrate:rollback' },
      { t: 'Periksa statusnya sekarang.', p: 'php artisan migrate:status' },
      { t: 'Buat pengisi data contoh.', p: 'php artisan make:seeder BarangSeeder', c: /^php artisan make:seeder \w+$/ }
    ] },
  { id: 'codeigniter', judul: 'CodeIgniter 4 dengan spark', kelompok: 'Pemrograman web', topik: ['pemweb-codeigniter'],
    ket: 'Di CodeIgniter namanya `spark`, tetapi caranya mirip dengan `artisan`.',
    langkah: [
      { t: 'Buat proyek baru.', p: 'composer create-project codeigniter4/appstarter kampus', c: /^composer create-project codeigniter4\/appstarter \S+$/ },
      { t: 'Masuk ke foldernya.', p: 'cd kampus', c: /^cd \S+$/ },
      { t: 'Coba jalankan migrasi. Gagal, karena basis datanya belum diatur.', p: 'php spark migrate', gagal: true },
      { t: 'Salin berkas contoh menjadi `.env`. Berkas ini berisi sandi, jadi tidak boleh ikut ke Git.', p: 'cp env .env' },
      { t: 'Aktifkan baris nama basis datanya. Bisa juga lewat `nano .env`.', p: "sed -i 's/^# database.default/database.default/' .env", c: /\.env$/ },
      { t: 'Buat migrasi, model, dan controller.', p: 'php spark make:migration CreateMahasiswaTable', c: /^php spark make:migration \w+$/ },
      { t: 'Jalankan lagi.', p: 'php spark migrate' },
      { t: 'Buat controller REST.', p: 'php spark make:controller Mahasiswa --restful', c: /^php spark make:controller \w+/ },
      { t: 'Lihat rutenya.', p: 'php spark routes' },
      { t: 'Nyalakan servernya.', p: 'php spark serve' },
      { t: 'Buka halamannya.', p: 'buka http://localhost:8080', c: /^(buka|curl) .*8080/ }
    ] },
  { id: 'npm', judul: 'npm dan Vite', kelompok: 'Pemrograman web', topik: ['pemweb-ajax', 'he-lisensi'],
    ket: 'Membuat proyek JavaScript, memasang paket, dan memeriksa apa saja yang ikut terpasang.',
    langkah: [
      { t: 'Buat proyek baru.', p: 'npm create vite@latest situs -- --template vanilla', c: /^npm create vite/ },
      { t: 'Masuk dan pasang paketnya.', p: 'cd situs && npm install', c: /npm (install|i)$/ },
      { t: 'Lihat catatan proyeknya. Nama paket dan versinya ada di sini.', p: 'cat package.json' },
      { t: 'Tambah satu paket.', p: 'npm install axios', c: /^npm (install|i|add) \S+$/ },
      { t: 'Lihat semua yang terpasang. Setiap paket punya lisensinya sendiri.', p: 'npm ls --all', c: /^npm (ls|list)/ },
      { t: 'Nyalakan server pengembangan.', p: 'npm run dev' },
      { t: 'Buka hasilnya.', p: 'buka http://localhost:5173', c: /^(buka|curl) .*5173/ },
      { t: 'Buat versi yang siap dipasang di hosting.', p: 'npm run build' }
    ] },
  { id: 'typescript', judul: 'TypeScript: periksa, lalu jalankan', kelompok: 'Pemrograman web', topik: ['ts-mulai', 'ts-proyek'],
    ket: 'Node.js bisa menjalankan berkas `.ts`, tetapi tidak memeriksa tipenya. Yang memeriksa adalah `tsc`. Di laptopmu, pasang dulu dengan `npm install -D typescript`. Di sini kompilatornya diunduh ke perambanmu, jadi butuh internet.', server: true,
    siap: "mkdir -p toko && cd toko && printf 'interface Barang {\\n  nama: string;\\n  harga: number;\\n}\\n\\nconst kopi: Barang = { nama: \"Kopi\", harga: 18000 };\\nconsole.log(kopi.nama, kopi.hraga * 2);\\n' > harga.ts",
    langkah: [
      { t: 'Baca programnya. Ada satu salah ketik di baris terakhir.', p: 'cat harga.ts', c: /^cat .*harga\.ts/ },
      { t: 'Jalankan langsung. Tidak ada galat sama sekali, hanya hasil yang aneh.', p: 'node harga.ts' },
      { t: 'Sekarang minta diperiksa. `--noEmit` berarti hanya memeriksa, tanpa membuat berkas.', p: 'npx tsc --noEmit harga.ts', c: /^(npx )?tsc (--noEmit harga\.ts|harga\.ts --noEmit)$/, gagal: true },
      { t: 'Perbaiki seperti sarannya.', p: 'sed -i s/hraga/harga/ harga.ts', c: /^(sed -i|nano) .*harga\.ts$/ },
      { t: 'Ubah menjadi JavaScript. Kalau tidak ada pesan, berarti bersih.', p: 'npx tsc harga.ts', c: /^(npx )?tsc harga\.ts$/ },
      { t: 'Lihat hasilnya. Interface dan semua keterangan tipenya hilang.', p: 'cat harga.js', c: /^cat .*harga\.js/ },
      { t: 'Jalankan hasilnya.', p: 'node harga.js' }
    ] },

  /* ---------- Basis data ---------- */
  { id: 'mysql', judul: 'MySQL dari terminal', kelompok: 'Basis data', topik: ['basdat-pengantar', 'basdat-ddl', 'basdat-dml', 'basdat-select'], mode: 'mysql', server: true,
    ket: 'Setiap perintah SQL diakhiri titik koma. Selama belum ada titik koma, MySQL menunggu lanjutannya.',
    langkah: [
      { t: 'Lihat basis data yang ada.', p: 'SHOW DATABASES;' },
      { t: 'Buat yang baru.', p: 'CREATE DATABASE toko;', c: /^create database \w+$/i },
      { t: 'Pakai basis data itu.', p: 'USE toko;', c: /^use \w+$/i },
      { t: 'Buat tabelnya.', p: 'CREATE TABLE barang (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  nama VARCHAR(50) NOT NULL,\n  harga INT NOT NULL\n);', c: /^create table /i },
      { t: 'Periksa bentuknya.', p: 'DESCRIBE barang;', c: /^desc(ribe)? \w+$/i },
      { t: 'Isi datanya.', p: "INSERT INTO barang (nama, harga) VALUES ('kopi', 12000), ('teh', 5000), ('gula', 15000);", c: /^insert into /i },
      { t: 'Ambil yang harganya di atas 10.000.', p: 'SELECT nama, harga FROM barang WHERE harga > 10000 ORDER BY harga;', c: /^select .*where/i },
      { t: 'Ubah satu baris. Jangan pernah lupa `WHERE`, karena tanpa itu semua baris ikut berubah.', p: "UPDATE barang SET harga = 6000 WHERE nama = 'teh';", c: /^update .*where/i },
      { t: 'Hitung ringkasannya.', p: 'SELECT COUNT(*) AS jumlah, AVG(harga) AS rata FROM barang;', c: /^select .*(count|avg|sum)\(/i },
      { t: 'Kembali ke terminal biasa.', p: 'exit' }
    ] },

  /* ---------- Keamanan ---------- */
  { id: 'openssl', judul: 'Kunci publik dan tanda tangan', kelompok: 'Keamanan', topik: ['kripto-kunci-publik', 'kripto-tanda-tangan', 'kripto-simetris', 'kaminfo-kripto'], server: true,
    ket: 'Semua kunci di sini sungguhan, dibuat di perambanmu. Pertama kali dipakai, ada unduhan sekitar 10 MB.',
    langkah: [
      { t: 'Buat kunci privat RSA 2048 bit.', p: 'openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out privat.pem', c: /^openssl (genpkey|genrsa) .*-out/ },
      { t: 'Izinnya otomatis 600: hanya pemiliknya yang boleh membaca.', p: 'ls -l privat.pem' },
      { t: 'Turunkan kunci publiknya. Yang ini boleh dibagikan ke siapa saja.', p: 'openssl pkey -in privat.pem -pubout -out publik.pem', c: /^openssl (pkey|rsa) .*-pubout/ },
      { t: 'Buat pesan.', p: 'echo "bayar 100000 ke Budi" > pesan.txt', c: /pesan\.txt$/ },
      { t: 'Tanda tangani dengan kunci privat.', p: 'openssl dgst -sha256 -sign privat.pem -out pesan.sig pesan.txt', c: /^openssl dgst .*-sign / },
      { t: 'Periksa dengan kunci publik.', p: 'openssl dgst -sha256 -verify publik.pem -signature pesan.sig pesan.txt', c: /^openssl dgst .*-verify / },
      { t: 'Ubah pesannya sedikit.', p: 'echo "bayar 900000 ke Budi" > pesan.txt', c: /pesan\.txt$/ },
      { t: 'Tanda tangannya tidak cocok lagi.', p: 'openssl dgst -sha256 -verify publik.pem -signature pesan.sig pesan.txt', gagal: true },
      { t: 'Untuk menyembunyikan isi, pakai enkripsi simetris. `-pbkdf2` membuat kata sandi lebih sulit ditebak.', p: 'openssl enc -aes-256-cbc -pbkdf2 -salt -in pesan.txt -out rahasia.bin -pass pass:contoh', c: /^openssl enc .*-in / },
      { t: 'Buka lagi.', p: 'openssl enc -d -aes-256-cbc -pbkdf2 -in rahasia.bin -pass pass:contoh', c: /^openssl enc .*-d / }
    ] },
  { id: 'suricata', judul: 'Suricata: menulis dan menguji rule', kelompok: 'Keamanan', topik: ['kaminfo-suricata', 'kaminfo-owasp', 'forensik-serangan'],
    ket: 'Pasang IDS, tulis rule, lalu picu sendiri. Semuanya di dalam komputer tiruan ini.',
    langkah: [
      { t: 'Pasang web server dan Suricata.', p: 'sudo apt install nginx suricata', c: /^sudo apt(-get)? install .*suricata/ },
      { t: 'Ambil kumpulan rule bawaan.', p: 'sudo suricata-update' },
      { t: 'Tulis rule sendiri. Nomor `sid` untuk rule lokal dimulai dari 1000000.', p: 'echo \'alert http any any -> $HOME_NET any (msg:"SQLi UNION SELECT"; http.uri; content:"union"; nocase; content:"select"; nocase; distance:0; sid:1000010; rev:1;)\' | sudo tee -a /etc/suricata/rules/local.rules', c: /local\.rules$/ },
      { t: 'Daftarkan berkas rule-nya. Lupa langkah ini adalah penyebab paling sering rule tidak pernah menyala.', p: "sudo sed -i 's|  - suricata.rules|&\\n  - /etc/suricata/rules/local.rules|' /etc/suricata/suricata.yaml", c: /suricata\.yaml$/ },
      { t: 'Uji pengaturannya **sebelum** menyalakan ulang.', p: 'sudo suricata -T -c /etc/suricata/suricata.yaml -v', c: /^sudo suricata -T/ },
      { t: 'Nyalakan ulang supaya rule baru dipakai.', p: 'sudo systemctl restart suricata' },
      { t: 'Kirim permintaan yang mirip serangan ke server sendiri.', p: 'curl -s "http://192.168.56.10/?id=1%27%20union%20select%201,2" -o /dev/null', c: /^curl .*union/i },
      { t: 'Baca alert-nya.', p: 'cat /var/log/suricata/fast.log', c: /fast\.log$/ },
      { t: 'Sekarang pencarian yang sah. Kata "selection" juga mengandung "select".', p: 'curl -s "http://192.168.56.10/?q=european+union+selection" -o /dev/null', c: /^curl .*selection/ },
      { t: 'Ternyata ikut menyala. Inilah *false positive*, dan rule-nya perlu diperbaiki.', p: 'tail -1 /var/log/suricata/fast.log', c: /fast\.log$/ },
      { t: 'Log lengkapnya berbentuk JSON.', p: 'jq \'select(.event_type=="alert") | .alert.signature\' /var/log/suricata/eve.json', c: /eve\.json$/ }
    ] },
  { id: 'pertahanan', judul: 'Mengamankan server', kelompok: 'Keamanan', topik: ['kaminfo-pertahanan-jaringan', 'kaminfo-recon', 'kaminfo-kerentanan', 'forensik-insiden'],
    ket: 'Lihat servermu dari luar, tutup yang tidak perlu, lalu baca siapa yang mencoba masuk. Memindai hanya boleh ke komputer sendiri atau yang mengizinkan secara tertulis.',
    langkah: [
      { t: 'Pasang pemindai porta.', p: 'sudo apt install nmap' },
      { t: 'Pindai komputer sendiri. Inilah yang dilihat orang dari luar.', p: 'nmap -sV 192.168.56.10', c: /^nmap .*192\.168\.56\.10$/ },
      { t: 'Dari dalam, ada satu lagi: 3306 milik MySQL. Alamatnya 127.0.0.1, jadi hanya bisa dipakai komputer ini sendiri. Itu benar.', p: 'ss -tln', c: /^ss / },
      { t: 'Izinkan SSH dulu. Kalau terbalik urutannya, kamu bisa terkunci dari server sendiri.', p: 'sudo ufw allow 22', c: /^sudo ufw allow (22|ssh|OpenSSH)(\/tcp)?$/ },
      { t: 'Nyalakan dinding apinya.', p: 'sudo ufw enable' },
      { t: 'Periksa.', p: 'sudo ufw status', c: /^sudo ufw status/ },
      { t: 'Alamat mana yang paling sering gagal masuk?', p: "sudo grep \"Failed password\" /var/log/auth.log | grep -oE '[0-9]+(\\.[0-9]+){3}' | sort | uniq -c | sort -rn", c: /auth\.log/ },
      { t: 'Blokir alamat itu.', p: 'sudo ufw deny from 198.51.100.23', c: /^sudo ufw deny from \S+/ },
      { t: 'Larang root masuk lewat SSH.', p: "sudo sed -i 's/^#\\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config", c: /sshd_config$/ },
      { t: 'Terapkan.', p: 'sudo systemctl restart ssh', c: /^sudo systemctl re(start|load) sshd?$/ }
    ] },

  /* ---------- Kontainer ---------- */
  { id: 'docker', judul: 'Docker: kontainer pertama', kelompok: 'Kontainer', topik: ['iti-virtualisasi', 'iti-cloud'],
    ket: 'Kontainer membungkus aplikasi beserta semua kebutuhannya, jadi jalannya sama di laptopmu dan di server.',
    langkah: [
      { t: 'Pasang Docker.', p: 'sudo apt install docker.io' },
      { t: 'Tambahkan dirimu ke grup docker supaya tidak perlu `sudo` terus.', p: 'sudo usermod -aG docker mahasiswa', c: /^sudo usermod -aG docker \S+$/ },
      { t: 'Jalankan kontainer percobaan. Citranya diunduh dulu karena belum ada.', p: 'docker run hello-world' },
      { t: 'Jalankan web server di belakang. Porta 8080 di komputermu disambungkan ke porta 80 di kontainer.', p: 'docker run -d -p 8080:80 --name web nginx', c: /^docker run .*-p \d+:80 .*nginx/ },
      { t: 'Lihat yang sedang berjalan.', p: 'docker ps' },
      { t: 'Buka.', p: 'curl http://localhost:8080', c: /^(curl|buka) .*8080/ },
      { t: 'Lihat pemakaian memorinya.', p: 'docker stats --no-stream', c: /^docker stats/ },
      { t: 'Hentikan.', p: 'docker stop web' },
      { t: 'Kontainernya masih ada, hanya berhenti.', p: 'docker ps -a' },
      { t: 'Hapus.', p: 'docker rm web' },
      { t: 'Citranya tetap tersimpan, jadi lain kali tidak perlu mengunduh lagi.', p: 'docker images' }
    ] }
];
if (typeof module !== 'undefined') module.exports = PELAJARAN;
