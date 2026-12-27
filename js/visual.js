/* ============================================================
   visual.js — animasi langkah demi langkah.

   Tiap algoritma adalah fungsi murni yang menghasilkan daftar
   bingkai (keadaan data + penjelasan). Tampilannya tinggal maju
   mundur di daftar itu, jadi langkahnya selalu bisa diulang.

   Diuji oleh `node tools/uji-visual.js` terhadap jawaban yang
   dihitung dengan cara lain.
   ============================================================ */
const Visual = (function () {
  'use strict';

  /* ---------- 1. Pengurutan ---------- */
  function urut(data, kerja) {
    const a = data.map(function (v, i) { return { v: v, id: i }; });
    const f = [];
    const n = { banding: 0, pindah: 0 };
    let beres = [];
    const R = {
      a: a, n: n,
      beres: function (x) { beres = beres.concat(x); },
      tukar: function (i, j) { const t = a[i]; a[i] = a[j]; a[j] = t; n.pindah++; },
      catat: function (teks, baris, o) {
        f.push(Object.assign({ a: a.slice(), beres: beres.slice(), sorot: [], teks: teks, baris: baris,
          angka: [['Pembandingan', n.banding], ['Pemindahan', n.pindah]] }, o));
      }
    };
    R.catat('Data awal. Tekan Putar atau maju satu langkah.', -1);
    kerja(R, a);
    beres = a.map(function (x, i) { return i; });
    R.catat('Selesai. Semua sudah terurut.', -1);
    return f;
  }

  function bubble(data) {
    return urut(data, function (R, a) {
      for (let akhir = a.length - 1; akhir > 0; akhir--) {
        let ada = false;
        for (let j = 0; j < akhir; j++) {
          R.n.banding++;
          const lebih = a[j].v > a[j + 1].v;
          R.catat('Bandingkan ' + a[j].v + ' dan ' + a[j + 1].v + '. ' + (lebih ? 'Yang kiri lebih besar.' : 'Urutannya sudah benar, lewati.'), 1, { sorot: [j, j + 1] });
          if (lebih) {
            R.tukar(j, j + 1);
            ada = true;
            R.catat('Tukar, sehingga ' + a[j + 1].v + ' bergeser ke kanan.', 2, { sorot: [j, j + 1], gerak: [j, j + 1] });
          }
        }
        R.beres([akhir]);
        if (!ada) { R.catat('Satu putaran penuh tanpa pertukaran. Artinya semuanya sudah urut, jadi berhenti.', 4); break; }
        R.catat(a[akhir].v + ' sudah di tempat akhirnya.', 3);
      }
    });
  }

  function selection(data) {
    return urut(data, function (R, a) {
      for (let i = 0; i < a.length - 1; i++) {
        let m = i;
        R.catat('Cari yang terkecil mulai dari posisi ' + (i + 1) + '. Sementara: ' + a[m].v + '.', 1, { sorot: [i] });
        for (let j = i + 1; j < a.length; j++) {
          R.n.banding++;
          const kecil = a[j].v < a[m].v;
          R.catat(kecil ? a[j].v + ' lebih kecil dari ' + a[m].v + '. Ini calon terkecil yang baru.' : a[j].v + ' tidak lebih kecil dari ' + a[m].v + '.', 2, { sorot: [m, j] });
          if (kecil) m = j;
        }
        if (m !== i) { R.tukar(i, m); R.beres([i]); R.catat('Tukar ' + a[i].v + ' ke posisi ' + (i + 1) + '.', 3, { gerak: [i, m] }); }
        else { R.beres([i]); R.catat(a[i].v + ' memang sudah di tempatnya, jadi tidak ada pertukaran.', 3); }
      }
    });
  }

  function insertion(data) {
    return urut(data, function (R, a) {
      for (let i = 1; i < a.length; i++) {
        const x = a[i].v;
        let j = i;
        R.catat('Ambil ' + x + '. Bagian di kirinya sudah urut.', 1, { sorot: [i], rentang: [0, i] });
        while (j > 0) {
          R.n.banding++;
          if (a[j - 1].v <= x) { R.catat(a[j - 1].v + ' tidak lebih besar dari ' + x + '. Berhenti di sini.', 2, { sorot: [j - 1, j], rentang: [0, i] }); break; }
          R.tukar(j - 1, j);
          R.catat(a[j].v + ' lebih besar dari ' + x + ', jadi geser ke kanan.', 3, { gerak: [j - 1, j], rentang: [0, i] });
          j--;
        }
        if (j === 0) R.catat(x + ' yang terkecil sejauh ini, jadi berada paling kiri.', 4, { sorot: [0], rentang: [0, i] });
      }
    });
  }

  function merge(data) {
    return urut(data, function (R, a) {
      (function bagi(lo, hi) {
        if (lo === hi) return;
        const t = Math.floor((lo + hi) / 2);
        R.catat('Belah posisi ' + (lo + 1) + ' sampai ' + (hi + 1) + ' menjadi dua.', 1, { rentang: [lo, hi] });
        bagi(lo, t);
        bagi(t + 1, hi);
        let i = lo, akhirKiri = t, j = t + 1;
        while (i <= akhirKiri && j <= hi) {
          R.n.banding++;
          const kanan = a[j].v < a[i].v;
          R.catat('Bandingkan yang terdepan: ' + a[i].v + ' dan ' + a[j].v + '. Ambil ' + (kanan ? a[j].v : a[i].v) + '.', 3, { sorot: [i, j], rentang: [lo, hi] });
          if (kanan) {
            const x = a.splice(j, 1)[0];
            a.splice(i, 0, x);
            R.n.pindah++;
            R.catat(x.v + ' masuk ke posisi ' + (i + 1) + '.', 4, { gerak: [i], rentang: [lo, hi] });
            akhirKiri++;
            j++;
          }
          i++;
        }
        R.catat('Posisi ' + (lo + 1) + ' sampai ' + (hi + 1) + ' sudah menyatu dan urut.', 5, { rentang: [lo, hi] });
      })(0, a.length - 1);
    });
  }

  function quick(data) {
    return urut(data, function (R, a) {
      (function sortir(lo, hi) {
        if (lo > hi) return;
        if (lo === hi) { R.beres([lo]); R.catat('Tinggal ' + a[lo].v + ' sendirian, jadi sudah di tempatnya.', 0, { rentang: [lo, hi] }); return; }
        const p = a[hi].v;
        let i = lo;
        R.catat('Pilih ' + p + ' sebagai pivot.', 1, { patokan: hi, rentang: [lo, hi] });
        for (let j = lo; j < hi; j++) {
          R.n.banding++;
          const kecil = a[j].v < p;
          R.catat(a[j].v + (kecil ? ' lebih kecil dari pivot, jadi masuk kelompok kiri.' : ' tidak lebih kecil dari pivot, biarkan.'), 2, { sorot: [j], patokan: hi, rentang: [lo, hi] });
          if (kecil) {
            if (i !== j) { R.tukar(i, j); R.catat('Tukar supaya ' + a[i].v + ' berada di kelompok kiri.', 3, { gerak: [i, j], patokan: hi, rentang: [lo, hi] }); }
            i++;
          }
        }
        if (i !== hi) R.tukar(i, hi);
        R.beres([i]);
        R.catat('Pivot ' + p + ' ditaruh di antara kedua kelompok. Itu tempat akhirnya.', 4, { gerak: [i], rentang: [lo, hi] });
        sortir(lo, i - 1);
        sortir(i + 1, hi);
      })(0, a.length - 1);
    });
  }

  /* ---------- 2. Pohon ---------- */
  function tinggi(p) { return p ? 1 + Math.max(tinggi(p.ki), tinggi(p.ka)) : 0; }
  function imbang(p) { return tinggi(p.ki) - tinggi(p.ka); }

  /** Salinan pohon yang siap digambar: x = urutan inorder, y = kedalaman. */
  function potret(akar) {
    const h = [];
    (function jalan(p, y, ind) {
      if (!p) return;
      jalan(p.ki, y + 1, p.id);
      h.push({ id: p.id, v: p.v, x: h.length, y: y, ind: ind, bf: imbang(p) });
      jalan(p.ka, y + 1, p.id);
    })(akar, 0, null);
    return h;
  }

  function pohon() {
    const P = { akar: null, f: [], no: 0,
      baru: function (v) { return { id: P.no++, v: v, ki: null, ka: null }; },
      catat: function (teks, baris, o) { P.f.push(Object.assign({ pohon: potret(P.akar), sorot: [], teks: teks, baris: baris }, o)); },
      /** Sisipan biasa tanpa animasi, untuk menyiapkan pohon. */
      isi: function (data) { data.forEach(function (v) { P.sisip(v, false); }); return P; },
      sisip: function (v, tampil, o) {
        if (!P.akar) { P.akar = P.baru(v); if (tampil) P.catat(v + ' menjadi akar karena pohonnya masih kosong.', 0, Object.assign({ gerak: [P.akar.id] }, o)); return [P.akar]; }
        const jejak = [];
        let p = P.akar;
        for (;;) {
          jejak.push(p);
          if (v === p.v) { if (tampil) P.catat(v + ' sudah ada, jadi tidak disisipkan lagi.', 3, Object.assign({ sorot: [p.id] }, o)); return []; }
          const sisi = v < p.v ? 'ki' : 'ka';
          if (tampil) P.catat('Sisipkan ' + v + ': ' + (sisi === 'ki' ? 'lebih kecil dari ' + p.v + ', ke kiri.' : 'lebih besar dari ' + p.v + ', ke kanan.'), sisi === 'ki' ? 1 : 2, Object.assign({ sorot: [p.id] }, o));
          if (!p[sisi]) {
            p[sisi] = P.baru(v);
            jejak.push(p[sisi]);
            if (tampil) P.catat('Tempatnya kosong. ' + v + ' menjadi anak ' + (sisi === 'ki' ? 'kiri ' : 'kanan ') + p.v + '.', 0, Object.assign({ gerak: [p[sisi].id] }, o));
            return jejak;
          }
          p = p[sisi];
        }
      } };
    return P;
  }

  function bstSisip(data) {
    const P = pohon();
    P.catat('Pohon masih kosong. Data disisipkan satu per satu dari kiri.', -1);
    data.forEach(function (v) { P.sisip(v, true); });
    P.catat('Selesai. Tingginya ' + tinggi(P.akar) + ' tingkat untuk ' + potret(P.akar).length + ' simpul.', -1);
    return P.f;
  }

  function bstCari(data, x) {
    const P = pohon().isi(data);
    P.catat('Cari ' + x + ', mulai dari akar.', -1);
    let p = P.akar, n = 0;
    const jejak = [];
    while (p) {
      n++;
      if (p.v === x) { P.catat('Ketemu setelah memeriksa ' + n + ' dari ' + potret(P.akar).length + ' simpul.', 1, { gerak: [p.id], jejak: jejak.slice() }); return P.f; }
      const ki = x < p.v;
      P.catat(x + (ki ? ' lebih kecil dari ' + p.v + '. Ke kiri, dan semua yang di kanan tidak perlu diperiksa.' : ' lebih besar dari ' + p.v + '. Ke kanan, dan semua yang di kiri tidak perlu diperiksa.'), ki ? 2 : 3, { sorot: [p.id], jejak: jejak.slice() });
      jejak.push(p.id);
      p = ki ? p.ki : p.ka;
    }
    P.catat('Jalannya habis setelah ' + n + ' simpul. ' + x + ' tidak ada di pohon ini.', 0, { jejak: jejak });
    return P.f;
  }

  function bstHapus(data, x) {
    const P = pohon().isi(data);
    P.catat('Hapus ' + x + '. Langkah pertama, cari dulu simpulnya.', -1);
    let p = P.akar, ind = null;
    while (p && p.v !== x) {
      P.catat(x + (x < p.v ? ' lebih kecil dari ' + p.v + ', ke kiri.' : ' lebih besar dari ' + p.v + ', ke kanan.'), 0, { sorot: [p.id] });
      ind = p;
      p = x < p.v ? p.ki : p.ka;
    }
    if (!p) { P.catat(x + ' tidak ada, jadi tidak ada yang dihapus.', 0); return P.f; }
    const ganti = function (i, lama, b) { if (!i) P.akar = b; else if (i.ki === lama) i.ki = b; else i.ka = b; };
    if (p.ki && p.ka) {
      P.catat(x + ' punya dua anak. Penggantinya adalah nilai terkecil di sisi kanan.', 3, { sorot: [p.id] });
      let q = p.ka, iq = p;
      while (q.ki) { P.catat('Terus ke kiri dari ' + q.v + '.', 3, { sorot: [q.id], patokan: p.id }); iq = q; q = q.ki; }
      P.catat(q.v + ' tidak punya anak kiri, jadi dialah penggantinya.', 3, { gerak: [q.id], patokan: p.id });
      p.v = q.v;
      P.catat('Salin ' + q.v + ' ke tempat ' + x + '. Sekarang ada dua ' + q.v + '.', 4, { gerak: [p.id], sorot: [q.id] });
      ganti(iq, q, q.ka);
      P.catat('Hapus ' + q.v + ' yang lama. Ia paling banyak punya satu anak, jadi mudah.', 4, { gerak: [p.id] });
    } else {
      const anak = p.ki || p.ka;
      P.catat(anak ? x + ' punya satu anak. Anaknya naik menggantikannya.' : x + ' adalah daun. Tinggal dilepas dari induknya.', anak ? 2 : 1, { sorot: [p.id] });
      ganti(ind, p, anak);
      P.catat(x + ' sudah terhapus.', anak ? 2 : 1, { gerak: anak ? [anak.id] : [] });
    }
    P.catat('Selesai. Dibaca inorder, isinya tetap urut: ' + potret(P.akar).map(function (s) { return s.v; }).join(', ') + '.', -1);
    return P.f;
  }

  function avl(data) {
    const P = pohon();
    const bf = { bf: true };
    P.catat('Angka kecil di bawah simpul adalah faktor imbang: tinggi kiri dikurangi tinggi kanan.', -1, bf);
    const putar = function (p, sisi) {                    // sisi: arah putaran
      const lain = sisi === 'ka' ? 'ki' : 'ka';
      const q = p[lain];
      p[lain] = q[sisi];
      q[sisi] = p;
      return q;
    };
    data.forEach(function (v) {
      const jejak = P.sisip(v, true, bf);
      for (let i = jejak.length - 2; i >= 0; i--) {
        const p = jejak[i], b = imbang(p);
        if (Math.abs(b) < 2) continue;
        const ind = jejak[i - 1] || null;
        const pasang = function (q) { if (!ind) P.akar = q; else if (ind.ki === p) ind.ki = q; else ind.ka = q; };
        const berat = b > 0 ? 'ki' : 'ka', ringan = b > 0 ? 'ka' : 'ki';
        const anak = p[berat];
        const ganda = (b > 0) !== (imbang(anak) > 0);
        const kasus = (b > 0 ? 'L' : 'R') + (ganda ? (b > 0 ? 'R' : 'L') : (b > 0 ? 'L' : 'R'));
        P.catat('Faktor imbang ' + p.v + ' menjadi ' + b + '. Ini kasus ' + kasus + ', butuh ' + (ganda ? 'dua putaran.' : 'satu putaran.'), 4, { bf: true, sorot: [p.id], gerak: [anak.id] });
        if (ganda) {
          const cucu = anak[ringan];
          p[berat] = putar(anak, berat);
          P.catat('Putaran pertama: ' + cucu.v + ' naik menggantikan ' + anak.v + '.', 5, { bf: true, gerak: [cucu.id], sorot: [p.id] });
        }
        const naik = p[berat];
        pasang(putar(p, ringan));
        P.catat('Putar ke ' + (ringan === 'ka' ? 'kanan' : 'kiri') + ': ' + naik.v + ' naik, ' + p.v + ' turun. Pohon seimbang lagi.', 5, { bf: true, gerak: [naik.id] });
        break;
      }
    });
    P.catat('Selesai. Tingginya ' + tinggi(P.akar) + ' tingkat untuk ' + potret(P.akar).length + ' simpul.', -1, bf);
    return P.f;
  }

  function jelajah(jenis) {
    return function (data) {
      const P = pohon().isi(data);
      const hasil = [];
      const tulis = function (p, baris) { hasil.push(p.v); P.catat('Catat ' + p.v + '.', baris, { gerak: [p.id], hasil: hasil.slice(), jejak: sudah.slice() }); sudah.push(p.id); };
      const sudah = [];
      P.catat('Mulai dari akar.', -1, { hasil: [] });
      if (jenis === 'level') {
        const q = [P.akar];
        while (q.length) {
          const p = q.shift();
          hasil.push(p.v);
          [p.ki, p.ka].forEach(function (a) { if (a) q.push(a); });
          P.catat('Ambil ' + p.v + ' dari depan antrean, catat, lalu masukkan anak-anaknya.', 1, { gerak: [p.id], hasil: hasil.slice(), jejak: sudah.slice(), wadah: ['Antrean', q.map(function (s) { return s.v; })] });
          sudah.push(p.id);
        }
      } else (function jalan(p) {
        if (!p) return;
        if (jenis === 'pre') tulis(p, 0); else P.catat('Datang ke ' + p.v + ', tetapi belum dicatat.', jenis === 'ino' ? 0 : 1, { sorot: [p.id], hasil: hasil.slice(), jejak: sudah.slice() });
        jalan(p.ki);
        if (jenis === 'ino') tulis(p, 1);
        jalan(p.ka);
        if (jenis === 'post') tulis(p, 2);
      })(P.akar);
      P.catat('Selesai: ' + hasil.join(', ') + '.', -1, { hasil: hasil.slice(), jejak: sudah.slice() });
      return P.f;
    };
  }

  function heap(data) {
    const a = [], f = [];
    const catat = function (teks, baris, o) {
      f.push(Object.assign({ sorot: [], teks: teks, baris: baris, larik: a.slice(),
        pohon: a.map(function (s, i) { return { id: s.id, v: s.v, i: i, y: Math.floor(Math.log2(i + 1)), ind: i ? a[(i - 1) >> 1].id : null }; }) }, o));
    };
    const tukar = function (i, j) { const t = a[i]; a[i] = a[j]; a[j] = t; };
    catat('Heap masih kosong. Kotak di bawah pohon adalah array yang sebenarnya disimpan.', -1);
    data.forEach(function (v, id) {
      a.push({ v: v, id: id });
      let i = a.length - 1;
      catat('Sisipkan ' + v + ' di tempat kosong pertama, yaitu indeks ' + i + '.', 0, { gerak: [id] });
      while (i > 0) {
        const j = (i - 1) >> 1;
        if (a[i].v >= a[j].v) { catat(v + ' tidak lebih kecil dari induknya, ' + a[j].v + '. Berhenti.', 1, { sorot: [a[i].id, a[j].id] }); break; }
        tukar(i, j);
        catat(v + ' lebih kecil dari induknya, ' + a[i].v + '. Tukar, naik ke indeks ' + j + '.', 1, { gerak: [a[j].id], sorot: [a[i].id] });
        i = j;
      }
    });
    const kecil = a[0].v, akhir = a.pop();
    if (a.length) {
      a[0] = akhir;
      catat('Ambil yang terkecil, ' + kecil + '. Lubang di puncak diisi elemen terakhir, ' + akhir.v + '.', 2, { gerak: [akhir.id] });
      for (let i = 0; ;) {
        let j = 2 * i + 1;
        if (j >= a.length) break;
        if (j + 1 < a.length && a[j + 1].v < a[j].v) j++;
        if (a[i].v <= a[j].v) { catat(akhir.v + ' tidak lebih besar dari anak terkecilnya, ' + a[j].v + '. Berhenti.', 3, { sorot: [a[i].id, a[j].id] }); break; }
        tukar(i, j);
        catat('Anak terkecilnya, ' + a[i].v + ', naik. ' + akhir.v + ' turun ke indeks ' + j + '.', 3, { gerak: [akhir.id], sorot: [a[i].id] });
        i = j;
      }
      catat('Selesai. Yang terkecil berikutnya, ' + a[0].v + ', sudah siap di puncak.', -1);
    } else catat('Ambil ' + kecil + '. Heap kembali kosong.', -1);
    return f;
  }

  /* ---------- 3. Graf ---------- */
  const TITIK = { A: [.06, .5], B: [.3, .1], C: [.3, .9], D: [.52, .5], E: [.74, .1], F: [.74, .9], G: [.95, .5] };
  const SISI = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'F', 10], ['B', 'E', 9], ['D', 'E', 2], ['D', 'F', 6], ['E', 'G', 3], ['F', 'G', 1]];

  function tetangga(sisi) {
    const g = {};
    sisi.forEach(function (s) {
      (g[s[0]] = g[s[0]] || []).push([s[1], s[2]]);
      (g[s[1]] = g[s[1]] || []).push([s[0], s[2]]);
    });
    Object.keys(g).forEach(function (x) { g[x].sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }); });
    return g;
  }
  function kunciSisi(a, b) { return a < b ? a + b : b + a; }

  function telusur(jenis) {
    return function (sisi, awal) {
      const g = tetangga(sisi), f = [], hasil = [], pakai = [], lihat = [awal];
      const wadah = [awal];
      const catat = function (teks, baris, o) {
        f.push(Object.assign({ sisi: sisi, sorot: [], sudah: hasil.slice(), antre: wadah.slice(), pakai: pakai.slice(), hasil: hasil.slice(), teks: teks, baris: baris,
          wadah: [jenis === 'bfs' ? 'Antrean' : 'Jalur saat ini', wadah.slice()] }, o));
      };
      if (jenis === 'bfs') {
        catat('Masukkan ' + awal + ' ke antrean dan tandai sudah dilihat.', 0);
        while (wadah.length) {
          const v = wadah.shift();
          hasil.push(v);
          catat('Ambil ' + v + ' dari depan antrean.', 1, { gerak: [v] });
          g[v].forEach(function (t) {
            const baru = lihat.indexOf(t[0]) === -1;
            if (baru) { lihat.push(t[0]); wadah.push(t[0]); pakai.push(kunciSisi(v, t[0])); }
            catat(baru ? t[0] + ' belum pernah dilihat. Tandai, lalu masuk ke belakang antrean.' : t[0] + ' sudah pernah dilihat, lewati.', baru ? 3 : 2, { gerak: [v], sorot: [t[0]], garis: kunciSisi(v, t[0]) });
          });
        }
      } else {
        wadah.length = 0;
        (function dalam(v) {
          wadah.push(v); hasil.push(v);
          catat('Kunjungi ' + v + '.', 0, { gerak: [v] });
          g[v].forEach(function (t) {
            const baru = lihat.indexOf(t[0]) === -1;
            if (baru) { lihat.push(t[0]); pakai.push(kunciSisi(v, t[0])); }
            catat(baru ? 'Dari ' + v + ', langsung masuk ke ' + t[0] + ' yang belum dikunjungi.' : t[0] + ' sudah dikunjungi, lewati.', baru ? 2 : 1, { gerak: [v], sorot: [t[0]], garis: kunciSisi(v, t[0]) });
            if (baru) dalam(t[0]);
          });
          wadah.pop();
          catat('Semua tetangga ' + v + ' sudah dicoba. ' + (wadah.length ? 'Mundur ke ' + wadah[wadah.length - 1] + '.' : ''), 3, { sorot: wadah.slice(-1) });
        })(awal);
      }
      catat('Selesai. Urutan kunjungan: ' + hasil.join(', ') + '.', -1);
      return f;
    };
  }

  function dijkstra(sisi, awal) {
    const g = tetangga(sisi), f = [], jarak = {}, asal = {}, pasti = [];
    const semua = Object.keys(g).sort();
    semua.forEach(function (x) { jarak[x] = Infinity; });
    jarak[awal] = 0;
    const catat = function (teks, baris, o) {
      f.push(Object.assign({ sisi: sisi, bobot: true, sorot: [], sudah: pasti.slice(),
        pakai: semua.filter(function (x) { return asal[x]; }).map(function (x) { return kunciSisi(x, asal[x]); }),
        tabel: semua.map(function (x) { return [x, jarak[x], asal[x] || '', pasti.indexOf(x) !== -1]; }), teks: teks, baris: baris }, o));
    };
    catat('Jarak ' + awal + ' adalah 0. Yang lain belum diketahui, jadi dianggap tak hingga.', 0);
    for (;;) {
      const sisa = semua.filter(function (x) { return pasti.indexOf(x) === -1 && jarak[x] < Infinity; });
      if (!sisa.length) break;
      const v = sisa.reduce(function (a, b) { return jarak[b] < jarak[a] ? b : a; });
      pasti.push(v);
      catat('Dari yang belum pasti, ' + v + ' paling dekat (' + jarak[v] + '). Jaraknya sekarang pasti.', 1, { gerak: [v] });
      g[v].forEach(function (t) {
        const u = t[0], w = t[1];
        if (pasti.indexOf(u) !== -1) return;
        const lewat = jarak[v] + w, lama = jarak[u];
        const lebih = lewat < lama;
        if (lebih) { jarak[u] = lewat; asal[u] = v; }
        const hitung = 'Ke ' + u + ' lewat ' + v + ': ' + (lewat - w) + ' + ' + w + ' = ' + lewat + '. ';
        catat(hitung + (lebih ? (lama === Infinity ? 'Ini jalan pertama yang ditemukan, catat.' : 'Lebih pendek dari ' + lama + ', perbarui.') : 'Tidak lebih pendek dari ' + lama + ', biarkan.'), lebih ? 3 : 2, { gerak: [v], sorot: [u], garis: kunciSisi(v, u) });
      });
    }
    catat('Selesai. Garis tebal menunjukkan jalur terpendek dari ' + awal + ' ke semua titik.', -1);
    return f;
  }

  /* ---------- 4. Daftar algoritma ---------- */
  const SISIP = ['kalau tempatnya kosong, taruh di situ', 'kalau lebih kecil, ke kiri', 'kalau lebih besar, ke kanan', 'kalau sama, sudah ada'];
  const ALAT = {
    bubble: { nama: 'Bubble sort', grup: 'Pengurutan', topik: 'sorting', jenis: 'urut', buat: bubble,
      kode: ['ulangi sampai urut:', '  bandingkan tiap pasangan bersebelahan', '    kalau kiri > kanan, tukar', '  yang terbesar kini di ujung', '  tidak ada pertukaran? berhenti'] },
    selection: { nama: 'Selection sort', grup: 'Pengurutan', topik: 'sorting', jenis: 'urut', buat: selection,
      kode: ['untuk setiap posisi i dari kiri:', '  anggap elemen i yang terkecil', '  bandingkan dengan semua di kanannya', '  tukar yang terkecil ke posisi i'] },
    insertion: { nama: 'Insertion sort', grup: 'Pengurutan', topik: 'sorting', jenis: 'urut', buat: insertion,
      kode: ['untuk setiap elemen mulai yang kedua:', '  ambil elemennya', '  kalau kirinya tidak lebih besar, berhenti', '  kalau lebih besar, geser ke kanan', '  sampai ujung kiri? taruh di situ'] },
    merge: { nama: 'Merge sort', grup: 'Pengurutan', topik: 'sorting-lanjutan', jenis: 'urut', buat: merge,
      kode: ['kalau tinggal satu, selesai', 'belah dua, urutkan masing-masing', 'gabungkan keduanya:', '  bandingkan yang terdepan', '  ambil yang lebih kecil', 'bagian ini sudah urut'] },
    quick: { nama: 'Quick sort', grup: 'Pengurutan', topik: 'sorting-lanjutan', jenis: 'urut', buat: quick,
      kode: ['kalau tinggal satu, selesai', 'pilih elemen terakhir sebagai pivot', 'bandingkan setiap elemen dengan pivot', '  lebih kecil? pindah ke kiri', 'taruh pivot di tengah', 'ulangi untuk sisi kiri dan kanan'] },
    bst: { nama: 'BST: menyisipkan', grup: 'Pohon', topik: 'tree-bst', jenis: 'pohon', buat: bstSisip, kode: SISIP },
    'bst-cari': { nama: 'BST: mencari', grup: 'Pohon', topik: 'tree-bst', jenis: 'pohon', cari: 60, buat: bstCari,
      kode: ['kalau simpulnya kosong, tidak ada', 'kalau sama, ketemu', 'kalau lebih kecil, ke kiri', 'kalau lebih besar, ke kanan'] },
    'bst-hapus': { nama: 'BST: menghapus', grup: 'Pohon', topik: 'tree-bst', jenis: 'pohon', cari: 50, buat: bstHapus,
      kode: ['cari simpulnya', 'daun: lepas saja', 'satu anak: anaknya naik', 'dua anak: cari terkecil di kanan', '  salin nilainya, hapus yang lama'] },
    preorder: { nama: 'Preorder', grup: 'Pohon', topik: 'tree-traversal', jenis: 'pohon', buat: jelajah('pre'), kode: ['catat simpul ini', 'jelajahi anak kiri', 'jelajahi anak kanan'] },
    inorder: { nama: 'Inorder', grup: 'Pohon', topik: 'tree-traversal', jenis: 'pohon', buat: jelajah('ino'), kode: ['jelajahi anak kiri', 'catat simpul ini', 'jelajahi anak kanan'] },
    postorder: { nama: 'Postorder', grup: 'Pohon', topik: 'tree-traversal', jenis: 'pohon', buat: jelajah('post'), kode: ['jelajahi anak kiri', 'jelajahi anak kanan', 'catat simpul ini'] },
    levelorder: { nama: 'Level order', grup: 'Pohon', topik: 'tree-traversal', jenis: 'pohon', buat: jelajah('level'), kode: ['selama antrean tidak kosong:', '  ambil yang terdepan, catat, masukkan anaknya'] },
    avl: { nama: 'AVL: menyisipkan dan memutar', grup: 'Pohon', topik: 'pohon-seimbang', jenis: 'pohon', data: [50, 25, 75, 10, 30, 5, 28], buat: avl,
      kode: SISIP.concat('dari bawah ke atas, periksa faktor imbang', 'kalau mencapai 2 atau -2, putar') },
    heap: { nama: 'Min-heap: menyisipkan dan mengambil', grup: 'Pohon', topik: 'heap', jenis: 'heap', data: [40, 10, 30, 50, 20, 5], buat: heap,
      kode: ['sisip: taruh di ujung array', '  selama lebih kecil dari induk, naik', 'ambil: puncak diganti elemen terakhir', '  selama lebih besar dari anak terkecil, turun'] },
    bfs: { nama: 'BFS', grup: 'Graf', topik: 'graph', jenis: 'graf', buat: telusur('bfs'),
      kode: ['masukkan titik awal ke antrean', 'ambil yang terdepan', '  untuk setiap tetangga yang sudah dilihat: lewati', '  untuk yang belum: tandai, masukkan ke belakang'] },
    dfs: { nama: 'DFS', grup: 'Graf', topik: 'graph', jenis: 'graf', buat: telusur('dfs'),
      kode: ['kunjungi titik ini', '  tetangga sudah dikunjungi: lewati', '  belum: langsung masuk ke sana', 'semua tetangga habis: mundur'] },
    dijkstra: { nama: 'Dijkstra', grup: 'Graf', topik: 'dijkstra', jenis: 'graf', buat: dijkstra,
      kode: ['jarak awal 0, yang lain tak hingga', 'pastikan titik terdekat yang belum pasti', '  hitung jarak ke tetangganya lewat titik itu', '  lebih pendek? perbarui jaraknya'] }
  };
  const UNTUK_TOPIK = { sorting: 'bubble', 'sorting-lanjutan': 'merge', 'tree-bst': 'bst', 'tree-traversal': 'preorder', heap: 'heap', 'pohon-seimbang': 'avl', graph: 'bfs', dijkstra: 'dijkstra' };
  const CONTOH = { urut: [38, 12, 45, 7, 29, 50, 18], pohon: [50, 30, 70, 20, 40, 60, 80], heap: [40, 10, 30, 50, 20, 5] };
  const MAKS = { urut: 12, pohon: 12, heap: 12 };

  /** Teks "5, 3 8" menjadi deret angka, atau pesan kesalahan. */
  function baca(teks, jenis) {
    const kata = teks.split(/[\s,;]+/).filter(Boolean);
    if (!kata.every(function (x) { return /^\d{1,2}$/.test(x) && Number(x) > 0; })) return { galat: 'Pakai bilangan bulat 1 sampai 99, dipisah koma.' };
    if (kata.length < 2) return { galat: 'Isi minimal dua angka.' };
    if (kata.length > MAKS[jenis]) return { galat: 'Paling banyak ' + MAKS[jenis] + ' angka supaya gambarnya terbaca.' };
    return { data: kata.map(Number) };
  }

  /* ---------- 5. Tampilan ---------- */
  let D, K = null;                                  // K: keadaan animasi yang sedang terbuka
  const TEMPO = { 1: 1500, 2: 800, 3: 350 };

  function halaman(hash) {
    const id = hash.replace(/^#\/visual\/?/, '') || 'bubble';
    const A = Object.prototype.hasOwnProperty.call(ALAT, id) && ALAT[id];
    if (!A) return null;
    if (K) clearTimeout(K.jam);
    K = { id: id, A: A, n: 0, putar: false, tempo: K ? K.tempo : 2, data: (A.data || CONTOH[A.jenis] || []).slice(), cari: A.cari, sisi: SISI, awal: 'A' };
    const grup = {};
    Object.keys(ALAT).forEach(function (x) { (grup[ALAT[x].grup] = grup[ALAT[x].grup] || []).push(x); });
    const pilih = Object.keys(grup).map(function (g) {
      return '<optgroup label="' + g + '">' + grup[g].map(function (x) { return '<option value="' + x + '"' + (x === id ? ' selected' : '') + '>' + ALAT[x].nama + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    const topik = D.topik(A.topik);
    return { judul: A.nama, html: '<div class="lebar visual"><header class="topic-head">' + D.remah([['Animasi']]) +
      '<h1>' + A.nama + '</h1><p class="ringkas">Maju selangkah demi selangkah. Coba tebak dulu langkah berikutnya sebelum menekan tombolnya.</p></header>' +
      '<form class="vis-atur" data-vis-atur><label>Algoritma <select data-vis-pilih>' + pilih + '</select></label>' +
      (A.jenis === 'graf'
        ? '<label>Mulai dari <select data-vis-awal>' + Object.keys(TITIK).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label>' +
          (id === 'dijkstra' ? '<button type="button" class="btn" data-vis="acak">Acak bobot</button>' : '')
        : '<label class="vis-data">Data <input name="data" inputmode="text" autocomplete="off" value="' + K.data.join(', ') + '"></label>' +
          (A.cari ? '<label>' + (id === 'bst-cari' ? 'Cari' : 'Hapus') + ' <input name="cari" class="vis-kecil" inputmode="numeric" autocomplete="off" value="' + A.cari + '"></label>' : '') +
          '<button class="btn">Pakai</button><button type="button" class="btn" data-vis="acak">Acak</button>') +
      '<p class="kuis-galat" role="alert"></p></form>' +
      '<div class="vis-badan"><div><div class="vis-panggung" data-vis-panggung><svg role="img"></svg><div class="vis-bawah"></div></div>' +
      '<p class="vis-teks" role="status"></p>' +
      '<div class="vis-tombol"><button type="button" class="btn" data-vis="awal" aria-label="Kembali ke awal">Awal</button>' +
        '<button type="button" class="btn" data-vis="mundur">Mundur</button>' +
        '<button type="button" class="btn btn-utama" data-vis="putar">Putar</button>' +
        '<button type="button" class="btn" data-vis="maju">Maju</button>' +
        '<label>Kecepatan <select data-vis-tempo><option value="1">Pelan</option><option value="2">Sedang</option><option value="3">Cepat</option></select></label></div>' +
      '<input class="vis-geser" type="range" min="0" value="0" aria-label="Langkah" data-vis-geser><p class="vis-hitung"></p></div>' +
      '<aside class="vis-kode"><h2>Langkah algoritma</h2><ol>' + A.kode.map(function (b) {
        return '<li style="padding-left:' + (10 + (b.length - b.trimStart().length) * 9) + 'px">' + b.trim() + '</li>';
      }).join('') + '</ol>' + (topik ? '<p><a href="#/t/' + A.topik + '">Baca topik ' + esc(topik.judul) + '</a></p>' : '') + '</aside></div></div>' };
  }

  function susun() {
    const A = K.A;
    K.f = A.jenis === 'graf' ? A.buat(K.sisi, K.awal) : A.cari ? A.buat(K.data, K.cari) : A.buat(K.data);
    K.n = 0;
  }

  /** Dipanggil setelah halaman terpasang di DOM. */
  function mulai() {
    if (!K || !D.main.querySelector('.visual')) return;
    susun();
    D.main.querySelector('[data-vis-tempo]').value = K.tempo;
    lukis(true);
  }

  function berhenti() { if (!K) return; K.putar = false; clearTimeout(K.jam); }

  /** Elemen <g> dipakai ulang menurut kuncinya supaya perpindahannya bergerak halus. */
  function pasangButir(svg, butir) {
    const ada = {};
    svg.querySelectorAll('g[data-k]').forEach(function (g) { ada[g.dataset.k] = g; });
    butir.forEach(function (b) {
      let g = ada[b.k];
      if (!g) {
        g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.dataset.k = b.k;
        svg.appendChild(g);
      }
      delete ada[b.k];
      g.setAttribute('class', b.kelas);
      g.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)';
      g.innerHTML = b.isi;
    });
    Object.keys(ada).forEach(function (k) { ada[k].remove(); });
  }
  function garis(svg, html) {
    let g = svg.querySelector('.vis-garis');
    if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'vis-garis'); svg.prepend(g); }
    g.innerHTML = html;
  }
  function kelas(f, id, dasar) {
    const c = [dasar];
    if ((f.gerak || []).indexOf(id) !== -1) c.push('gerak');
    else if (f.sorot.indexOf(id) !== -1) c.push('sorot');
    else if (f.patokan === id) c.push('patokan');
    else if ((f.jejak || f.sudah || f.beres || []).indexOf(id) !== -1) c.push('sudah');
    return c.join(' ');
  }

  function lukisUrut(svg, f, w) {
    const n = f.a.length, h = 230, lebar = Math.min(64, w / n), geser = (w - lebar * n) / 2;
    const maks = Math.max.apply(null, f.a.map(function (x) { return x.v; }));
    pasangButir(svg, f.a.map(function (x, i) {
      const t = 14 + x.v / maks * (h - 60);
      const luar = f.rentang && (i < f.rentang[0] || i > f.rentang[1]);
      return { k: x.id, x: geser + i * lebar, y: 0, kelas: kelas(f, i, 'batang') + (luar ? ' luar' : ''),
        isi: '<rect x="2" y="' + (h - 24 - t) + '" width="' + (lebar - 4) + '" height="' + t + '" rx="4"></rect><text x="' + lebar / 2 + '" y="' + (h - 5) + '">' + x.v + '</text>' };
    }));
    return h;
  }

  function lukisPohon(svg, f, w) {
    const s = f.pohon, r = 17, kolom = K.A.jenis === 'heap';
    const banyak = Math.max.apply(null, K.f.map(function (x) { return x.pohon.length; }));
    const dalam = Math.max.apply(null, K.f.map(function (x) { return x.pohon.reduce(function (m, p) { return Math.max(m, p.y); }, 0); }));
    const jy = f.bf ? 66 : 58;
    const letak = {};
    const jx = Math.min(58, (w - 2 * r - 4) / Math.max(1, banyak - 1));
    const tepi = (w - jx * (s.length - 1)) / 2;
    s.forEach(function (p) {
      const x = kolom ? w * (p.i - Math.pow(2, p.y) + 1.5) / Math.pow(2, p.y) : tepi + p.x * jx;
      letak[p.id] = [x, r + 4 + p.y * jy];
    });
    garis(svg, s.filter(function (p) { return p.ind !== null; }).map(function (p) {
      const a = letak[p.ind], b = letak[p.id];
      return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"></line>';
    }).join(''));
    pasangButir(svg, s.map(function (p) {
      return { k: p.id, x: letak[p.id][0], y: letak[p.id][1], kelas: kelas(f, p.id, 'simpul'),
        isi: '<circle r="' + r + '"></circle><text y="5">' + p.v + '</text>' + (f.bf ? '<text class="vis-bf" y="' + (r + 15) + '">' + p.bf + '</text>' : '') };
    }));
    return r * 2 + 10 + dalam * jy + (f.bf ? 18 : 0);
  }

  function lukisGraf(svg, f, w) {
    const h = Math.min(320, Math.max(230, w * .5)), r = 19;
    const p = function (x) { return [r + 3 + TITIK[x][0] * (w - 2 * r - 6), r + 3 + TITIK[x][1] * (h - 2 * r - 6)]; };
    garis(svg, f.sisi.map(function (s) {
      const a = p(s[0]), b = p(s[1]), k = kunciSisi(s[0], s[1]);
      return '<line class="' + (f.pakai.indexOf(k) !== -1 ? 'pakai' : '') + (f.garis === k ? ' kini' : '') + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"></line>' +
        (f.bobot ? '<rect x="' + ((a[0] + b[0]) / 2 - 13) + '" y="' + ((a[1] + b[1]) / 2 - 11) + '" width="26" height="22" rx="6"></rect><text x="' + (a[0] + b[0]) / 2 + '" y="' + ((a[1] + b[1]) / 2 + 5) + '">' + s[2] + '</text>' : '');
    }).join(''));
    pasangButir(svg, Object.keys(TITIK).map(function (x) {
      return { k: x, x: p(x)[0], y: p(x)[1], kelas: kelas(f, x, 'simpul'), isi: '<circle r="' + r + '"></circle><text y="5">' + x + '</text>' };
    }));
    return h;
  }

  function kotak(judul, isi) {
    return '<div class="vis-kotak"><span>' + judul + '</span>' + (isi.length ? isi.map(function (x) { return '<b>' + x + '</b>'; }).join('') : '<i>kosong</i>') + '</div>';
  }

  function lukis(langsung) {
    const akar = D.main.querySelector('.visual');
    if (!akar || !K.f) return;
    const f = K.f[K.n], svg = akar.querySelector('svg');
    const w = Math.floor(svg.parentNode.clientWidth) - 24;
    svg.classList.toggle('langsung', !!langsung);
    const h = (K.A.jenis === 'urut' ? lukisUrut : K.A.jenis === 'graf' ? lukisGraf : lukisPohon)(svg, f, w);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('aria-label', K.A.nama + ', langkah ' + (K.n + 1) + ' dari ' + K.f.length);
    akar.querySelector('.vis-bawah').innerHTML =
      (f.larik ? kotak('Array', f.larik.map(function (x) { return x.v; })) : '') +
      (f.wadah ? kotak(f.wadah[0], f.wadah[1]) : '') +
      (f.hasil ? kotak('Hasil', f.hasil) : '') +
      (f.angka ? '<p>' + f.angka.map(function (x) { return x[0] + ': <b>' + x[1] + '</b>'; }).join(' &nbsp; ') + '</p>' : '') +
      (f.tabel ? '<div class="tabel-gulir"><table class="vis-tabel"><tr><th scope="row">Titik</th>' + f.tabel.map(function (t) { return '<td' + (t[3] ? ' class="pasti"' : '') + '>' + t[0] + '</td>'; }).join('') +
        '</tr><tr><th scope="row">Jarak</th>' + f.tabel.map(function (t) { return '<td' + (t[3] ? ' class="pasti"' : '') + '>' + (t[1] === Infinity ? '∞' : t[1]) + '</td>'; }).join('') +
        '</tr><tr><th scope="row">Dari</th>' + f.tabel.map(function (t) { return '<td' + (t[3] ? ' class="pasti"' : '') + '>' + (t[2] || '–') + '</td>'; }).join('') + '</tr></table></div>' : '');
    const teks = akar.querySelector('.vis-teks');
    teks.setAttribute('aria-live', K.putar ? 'off' : 'polite');
    teks.textContent = f.teks;
    akar.querySelectorAll('.vis-kode li').forEach(function (li, i) { li.classList.toggle('kini', i === f.baris); });
    const geser = akar.querySelector('[data-vis-geser]');
    geser.max = K.f.length - 1;
    geser.value = K.n;
    akar.querySelector('.vis-hitung').textContent = 'Langkah ' + (K.n + 1) + ' dari ' + K.f.length;
    akar.querySelector('[data-vis=putar]').textContent = K.putar ? 'Jeda' : K.n === K.f.length - 1 ? 'Ulangi' : 'Putar';
    akar.querySelectorAll('[data-vis=awal],[data-vis=mundur]').forEach(function (b) { b.setAttribute('aria-disabled', K.n === 0); });
    akar.querySelector('[data-vis=maju]').setAttribute('aria-disabled', K.n === K.f.length - 1);
  }

  function ke(n, langsung) {
    K.n = Math.max(0, Math.min(K.f.length - 1, n));
    lukis(langsung);
  }
  function detak() {
    K.jam = setTimeout(function () {
      if (!K.putar || !D.main.querySelector('.visual')) return berhenti();
      if (K.n + 1 >= K.f.length - 1) K.putar = false;
      ke(K.n + 1);
      if (K.putar) detak();
    }, TEMPO[K.tempo]);
  }

  function acak() {
    if (K.A.jenis === 'graf') { K.sisi = SISI.map(function (s) { return [s[0], s[1], 1 + Math.floor(Math.random() * 9)]; }); return; }
    const a = [];
    while (a.length < 7) { const x = 1 + Math.floor(Math.random() * 99); if (a.indexOf(x) === -1) a.push(x); }
    K.data = a;
    D.main.querySelector('[name=data]').value = a.join(', ');
    const c = D.main.querySelector('[name=cari]');
    if (c) c.value = K.cari = a[Math.floor(Math.random() * a.length)];
    D.main.querySelector('.kuis-galat').textContent = '';
  }

  function pasang(d) {
    D = d;
    D.main.addEventListener('click', function (e) {
      const b = e.target.closest('[data-vis]');
      if (!b || !K) return;
      const x = b.dataset.vis;
      if (x === 'putar' && !K.putar) {
        if (K.n === K.f.length - 1) K.n = 0;
        K.putar = true;
        lukis();
        detak();
        return;
      }
      berhenti();
      if (x === 'acak') { acak(); susun(); lukis(true); }
      else ke(x === 'awal' ? 0 : x === 'mundur' ? K.n - 1 : x === 'maju' ? K.n + 1 : K.n);
    });
    D.main.addEventListener('input', function (e) { if (e.target.matches('[data-vis-geser]')) { berhenti(); ke(Number(e.target.value)); } });
    D.main.addEventListener('change', function (e) {
      if (e.target.matches('[data-vis-pilih]')) { berhenti(); location.hash = '#/visual/' + e.target.value; }
      else if (e.target.matches('[data-vis-tempo]')) K.tempo = Number(e.target.value);
      else if (e.target.matches('[data-vis-awal]')) { berhenti(); K.awal = e.target.value; susun(); lukis(true); }
    });
    D.main.addEventListener('submit', function (e) {
      if (!e.target.matches('[data-vis-atur]')) return;
      e.preventDefault();
      const galat = e.target.querySelector('.kuis-galat');
      if (!e.target.data) return;
      const h = baca(e.target.data.value, K.A.jenis);
      const c = e.target.cari && e.target.cari.value.trim();
      galat.textContent = h.galat || (c !== undefined && !/^[1-9]\d?$/.test(c) ? 'Angka yang dituju harus 1 sampai 99.' : '');
      if (galat.textContent) return;
      berhenti();
      K.data = h.data;
      if (c !== undefined) K.cari = Number(c);
      susun();
      lukis(true);
    });
    let tunda;
    window.addEventListener('resize', function () { clearTimeout(tunda); tunda = setTimeout(function () { if (K && D.main.querySelector('.visual')) lukis(true); }, 120); });
  }

  function untukTopik(id) { return UNTUK_TOPIK[id] ? '#/visual/' + UNTUK_TOPIK[id] : ''; }

  return { ALAT: ALAT, SISI: SISI, UNTUK_TOPIK: UNTUK_TOPIK, baca: baca, halaman: halaman, mulai: mulai, berhenti: berhenti, pasang: pasang, untukTopik: untukTopik };
})();
