# ARCHITECTURE — PythaPals

Versi 0.2 · Selaras dengan PRD.md v0.2 dan kode draf aplikasi

## 1. Gambaran Umum

PythaPals adalah **aplikasi frontend saja** (*single-page application*) yang berjalan sepenuhnya di browser. Tidak ada server sendiri pada versi 1.

```
┌───────────────────────── Browser / HP Android ─────────────────────────┐
│                                                                        │
│  React: pages/  ──►  components/  (tampilan)                           │
│        │                                                               │
│        ├──► state/ProgresContext  ──► logic/penyimpanan ──► localStorage│
│        │                                                               │
│        └──► logic/  (fungsi murni: pythagoras, diagnosis, skor,        │
│                      permainan, acak)   ◄── data/ (materi, soal,       │
│                                                    instrumen, level)    │
│                                                                        │
│  Service Worker (PWA) ──► cache semua file → bisa dibuka offline       │
└────────────────────────────────────────────────────────────────────────┘
```

**Alasan tanpa backend:** perhitungan cukup ringan untuk browser; data hanya progres satu siswa di perangkatnya; lebih sedikit titik gagal saat presentasi. Rancangan backend opsional ada di API.md.

## 2. Teknologi (terpasang)

| Kebutuhan | Pustaka | Versi terpasang |
|---|---|---|
| UI | React (JavaScript) | 19.3 |
| Build tool | Vite | 8.3 |
| Navigasi | React Router (`HashRouter`) | 7.18 |
| Animasi | Framer Motion | 14.14 |
| PWA | vite-plugin-pwa (Workbox) | 2.0 |
| Uji otomatis | Vitest | 5.1 |
| Pembuat ikon | sharp (hanya untuk `npm run ikon`) | 0.35 |
| Gaya | CSS biasa + CSS variables | — |
| Penyimpanan | localStorage | — |

**HashRouter** dipilih agar aplikasi bisa di-hosting di mana saja (Vercel, Netlify, GitHub Pages) tanpa pengaturan server. Alamat halaman berbentuk `…/#/materi`.

## 3. Struktur Folder

```
PythaPals_Pembelajaran_Tripel_Pythagoras/
├── *.md                      ← dokumen perencanaan
├── index.html                ← halaman HTML tunggal
├── vite.config.js            ← pengaturan Vite + PWA + Vitest
├── package.json              ← daftar pustaka & perintah npm
├── scripts/buat-ikon.mjs     ← membuat ikon PWA dari gambar Lumi
├── public/
│   ├── favicon.svg
│   └── icons/                ← ikon-192.png, ikon-512.png, ikon-maskable-512.png
├── src/
│   ├── main.jsx              ← titik masuk
│   ├── App.jsx               ← daftar rute
│   ├── state/
│   │   └── ProgresContext.jsx ← progres belajar untuk semua halaman
│   ├── pages/
│   │   ├── Beranda.jsx  Pemanasan.jsx  Materi.jsx  MateriBagian.jsx
│   │   ├── Eksplorasi.jsx  Latihan.jsx  Tes.jsx  ZonaBermain.jsx
│   │   └── HasilBelajar.jsx  TidakDitemukan.jsx
│   ├── components/
│   │   ├── layout/TataLetak.jsx   ← header + navigasi
│   │   ├── Lumi.jsx (+ Lumi.css)  ← maskot, 4 ekspresi
│   │   ├── SegitigaSiku.jsx       ← segitiga SVG + persegi sisi
│   │   ├── Ilustrasi.jsx          ← pemilih ilustrasi materi
│   │   ├── LangkahDemiLangkah.jsx ← langkah dibuka satu per satu
│   │   ├── KotakRumus.jsx  KartuUmpanBalik.jsx  Pembahasan.jsx
│   │   ├── SoalPilihan.jsx  SoalAngka.jsx  IsianJawabanAkhir.jsx
│   │   ├── Halaman.jsx            ← pembungkus halaman + animasi masuk
│   │   └── game/  BenarSalah.jsx  MisiSisiMiring.jsx  PemburuTripel.jsx
│   ├── data/
│   │   ├── materi.js         ← isi 7 bagian materi + kuis pemanasan
│   │   ├── soalLatihan.js    ← bank soal latihan (DRAF)
│   │   ├── instrumen.js      ← instrumen pretest–posttest (ASLI, jangan diubah)
│   │   └── levelPermainan.js
│   ├── logic/                ← FUNGSI MURNI, tanpa React
│   │   ├── pythagoras.js  diagnosis.js  skor.js
│   │   ├── permainan.js  acak.js  penyimpanan.js
│   └── styles/
│       ├── tokens.css        ← warna, jarak, font
│       └── global.css
└── tests/
    ├── pythagoras.test.js    ← logika matematika & diagnosis
    ├── permainan.test.js     ← pembuat soal acak, bintang, lencana
    └── halaman.test.js       ← semua halaman bisa dirender
```

**Prinsip:** isi (data) dipisah dari tampilan (komponen) dan dari logika (fungsi murni). Mengubah soal cukup di `src/data/`.

## 4. Rute Halaman

| URL | Halaman |
|---|---|
| `#/` | Beranda |
| `#/pemanasan` | Pemanasan bilangan kuadrat |
| `#/materi` | Daftar bagian materi |
| `#/materi/:id` | Isi satu bagian (id 1–7) |
| `#/eksplorasi` | Lab Tripel |
| `#/latihan` | Latihan Soal |
| `#/tes` | Pretest & Posttest |
| `#/bermain` | Zona Bermain |
| `#/hasil` | Hasil Belajar |

Semua halaman kecuali Beranda dimuat *lazy* (saat dibuka) agar tampilan awal cepat.

## 5. Algoritma Inti

Bagian ini sekaligus bahan presentasi untuk mata kuliah Algoritma Pemrograman.

| Fungsi (file) | Algoritma | Konsep pemrograman |
|---|---|---|
| `kuadrat(n)` (pythagoras.js) | n × n | Fungsi, aritmetika |
| `urutkanTiga(x, y, z)` | Urutkan naik; terbesar menjadi c | Array, pengurutan |
| `validasiInput(teks)` | Cek kosong, angka, > 0, bulat | Percabangan bertingkat |
| `akarBulat(n)` | Bulatkan √n lalu cek r × r = n | Pengecekan kuadrat sempurna |
| `cekTripel(x, y, z)` | Urutkan → kuadratkan → jumlahkan → bandingkan; beri c seharusnya | Sekuens + percabangan |
| `cariSisiMiring(a, b)` | c = √(a² + b²) | Fungsi matematika |
| `fpb(a, b)` | **Algoritma Euclid** | Perulangan `while` |
| `daftarTripel(batas)` | Coba semua pasangan a < b, cek c bulat | **Perulangan bersarang** |
| `diagnosisSisiMiring(a, b, j)` (diagnosis.js) | Cocokkan jawaban dengan daftar pola kesalahan | **Pencarian linear** |
| `acakUrutan(array)` (acak.js) | **Fisher–Yates shuffle** | Perulangan mundur, tukar nilai |
| `buatPapanPemburu(...)` (permainan.js) | Bangkitkan acak, uji semua kombinasi 3 kartu, ulangi jika ada tripel ganda | Perulangan bersarang 3 tingkat, *generate-and-test* |
| `hitungBintang`, `pesanMotivasi` (skor.js) | Ambang batas persentase | Percabangan |
| `hitungLencana(data)` | Setiap lencana punya fungsi syarat | Array objek + fungsi sebagai data |

Contoh keluaran `cekTripel(7, 24, 26)`:

```js
{
  urut: [7, 24, 26], kuadrat: [49, 576, 676], jumlah: 625,
  adalahTripel: false, cSeharusnya: 25,
  langkah: [ {judul:'Urutkan', ...}, {judul:'Kuadratkan', ...}, ... ]
}
```

## 6. Diagnosis Kesalahan (`src/logic/diagnosis.js`)

Menjawab kebutuhan N7 (siswa ingin tahu "salahnya kenapa"). Untuk soal "cari c bila a dan b diketahui":

| Jawaban siswa sama dengan | Pesan |
|---|---|
| c (benar) | "Benar! a² + b² = …, dan √… = c." |
| a + b | Menjumlahkan tanpa mengkuadratkan |
| 2a + 2b | Kuadrat bukan dikali 2 |
| a² + b² | Itu c², belum diakarkan |
| √\|b² − a²\| | Mengurangkan, seharusnya menjumlahkan |
| selisih ≤ 1 dari c | Sudah dekat, cek perhitungan |
| lainnya | Ajak melihat pembahasan |

Untuk "hitung a² + b²": dikenali juga kesalahan 2a + 2b dan (a + b)². Pemanasan mengenali n × 2 dan n + n.

## 7. Penyimpanan Data (`src/logic/penyimpanan.js`)

Satu kunci localStorage: `pythapals:v1`.

```js
{
  namaPanggilan: '',
  pemanasanSelesai: false, pemanasanSkor: 0,
  materiSelesai: ['1', '2'],
  jumlahEksplorasi: 0,
  latihan: { '1': { dikerjakan, benar, salah, nilaiTerbaik } },
  riwayat: [{ tanggal, jenis: 'latihan'|'bermain'|'tes', judul, benar, total, nilai }],  // maks. 50
  bintang: { benarSalah: { mudah, sedang, sulit }, lengkapiTripel: {...}, pemburuTripel: {...} },
  tes: {
    pretest:  { tanggal, uraian, isian, status, benarAkhir, totalAkhir, skorRubrik, centangRubrik },
    posttest: { ... }
  }
}
```

Semua akses dibungkus `try/catch`. Saat dimuat, data lama digabung dengan bentuk data terbaru agar tidak rusak bila versi aplikasi berubah.

## 8. PWA

- `vite-plugin-pwa` membuat `manifest.webmanifest` dan `sw.js` saat `npm run build`.
- Semua file hasil build di-*precache* (±545 KB) → bisa dibuka offline.
- Font Nunito diambil dari Google Fonts; saat offline tanpa cache, otomatis memakai font sistem.
- Syarat pemasangan: HTTPS (atau `localhost`).

## 9. Kinerja

- Bundle JS awal ±137 KB gzip; tiap halaman 0,5–4 KB gzip dimuat saat dibuka.
- Ilustrasi berupa SVG inline, tanpa gambar besar.
- Animasi hanya `transform`/`opacity`; dimatikan bila perangkat meminta *reduced motion*.
