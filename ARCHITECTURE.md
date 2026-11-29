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
├── .env.example             ← contoh pengaturan server (tanpa key asli)
├── api/                      ← SERVER (Vercel Serverless Function)
│   ├── lumi.js               ← POST /api/lumi (pintu HTTP)
│   └── _lib/                 ← awalan "_" = bukan alamat publik
│       ├── inti.js           ← prosesLumi: validasi → tutor / chat (mock atau AI) → pengaman
│       ├── validasi.js  pengaman.js  mock.js
│       ├── openrouter.js     ← panggilan OpenRouter (model :free saja, data_collection deny)
│       ├── privasi.js        ← menyamarkan nama/email/no. HP/sekolah sebelum dikirim ke AI
│       └── promptLumi.js     ← prompt karakter Lumi (pesan sistem untuk AI)
├── scripts/
│   ├── buat-ikon.mjs         ← membuat ikon PWA dari gambar Lumi
│   └── vite-plugin-lumi.mjs  ← /api/lumi di localhost saat npm run dev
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
│   │   ├── lumi/  PanelBantuan.jsx  ChatLumi.jsx  TombolTanyaLumi.jsx
│   │   └── game/  BenarSalah.jsx  MisiSisiMiring.jsx  PemburuTripel.jsx
│   ├── data/
│   │   ├── materi.js         ← isi 7 bagian materi + kuis pemanasan
│   │   ├── soalLatihan.js    ← bank soal latihan (DRAF)
│   │   ├── instrumen.js      ← instrumen pretest–posttest (ASLI, jangan diubah)
│   │   ├── levelPermainan.js
│   │   ├── bantuanLumi.js    ← templat tangga bantuan (DRAF)
│   │   └── faqLumi.js        ← FAQ lokal Lumi (DRAF)
│   ├── logic/                ← FUNGSI MURNI, tanpa React
│   │   ├── pythagoras.js  diagnosis.js  skor.js
│   │   ├── permainan.js  acak.js  penyimpanan.js
│   │   ├── tutor.js  faq.js  kuotaLumi.js  aksesLumi.js
│   ├── services/
│   │   └── lumiApi.js        ← FAQ → kuota → offline → /api/lumi → cadangan
│   └── styles/
│       ├── tokens.css        ← warna, jarak, font
│       └── global.css
└── tests/
    ├── pythagoras.test.js    ← logika matematika & diagnosis
    ├── permainan.test.js     ← pembuat soal acak, bintang, lencana
    ├── halaman.test.js       ← semua halaman bisa dirender
    ├── tutor.test.js  faq.test.js  lumiApi.test.js
    ├── api-lumi.test.js      ← server: 400/403/405, mock, key tidak bocor
    ├── openrouter.test.js    ← mode AI: model gratis, privasi, cadangan, pengaman pretest
    └── lumi-tampilan.test.js ← Panel Bantuan & tombol Tanya Lumi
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

| Jawaban siswa sama dengan | Pesan (`kode`) |
|---|---|
| c (benar) | "Benar! a² + b² = …, dan √… = c." (`benar`) |
| a + b | Menjumlahkan tanpa mengkuadratkan (`tanpaKuadrat`) |
| 2a + 2b | Kuadrat bukan dikali 2 (`kuadratKali2`) |
| a² + b² | Itu c², belum diakarkan (`lupaAkar`) |
| √\|b² − a²\| | Mengurangkan, seharusnya menjumlahkan (`mengurangkan`) |
| selisih ≤ 1 dari c | Sudah dekat, cek perhitungan (`hampir`) |
| lainnya | Ajak melihat pembahasan (`lainnya`) |

Untuk "hitung a² + b²": dikenali juga kesalahan 2a + 2b (`kuadratKali2`) dan (a + b)² (`kuadratkanJumlah`). Pemanasan mengenali n × 2 (`kuadratKali2`) dan n + n (`kuadratTambah`).
Kolom `kode` (ditambahkan 29 Nov 2026) dipakai Panel Bantuan Lumi untuk memilih penjelasan dan tingkat bantuan awal (§10).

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

## 10. Lumi Hibrida (ditambahkan 29 Nov 2026)

**a. Tutor RMT berbasis aturan** (`src/logic/tutor.js`, data di `src/data/bantuanLumi.js`). Berjalan offline, tanpa AI, dan tanpa kuota.
Panel Bantuan menggantikan tombol "💡 Butuh petunjuk?". Siswa membuka bantuan sendiri, satu tingkat setiap kali (format *cake*, RMT.md):

| Tingkat | Nama | Isi |
|---|---|---|
| 1 | Orientasi | Apa yang diketahui dan ditanya? |
| 2 | Cara berpikir | Fungsi kognitif, misalnya menentukan sisi miring |
| 3 | Petunjuk | **Teks petunjuk asli soal** (bila ada) |
| 4 | Langkah rumpang | Langkah dengan bagian kosong ▢ |
| 5 | Contoh serupa | Tripel lain yang dipilih dengan **pencarian linear**; angka soal, kunci, dan angka instrumen dihindari |

Tombol **"❓ Kenapa jawabanku salah?"** memakai `kode` diagnosis (§6): penjelasan jenis kesalahan ditampilkan, lalu bantuan melompat ke tingkat yang sesuai. Setelah jawaban benar, muncul satu pertanyaan refleksi.
**Jaminan:** `tests/tutor.test.js` memeriksa semua soal latihan, kartu coba materi, dan kuis pemanasan di semua tingkat. Tidak satu pun petunjuk boleh menyebut kunci jawaban.

**b. Chat "Tanya Lumi"**. Tombol melayang hanya tampil di `/materi`, `/latihan`, dan `/eksplorasi` (`src/logic/aksesLumi.js`). Alurnya dijelaskan di API.md §0.
FAQ lokal memakai **pencarian linear dengan skor**: frasa utuh bernilai 2 dan kata bernilai 1. Perangkat menjawab sendiri jika skor ≥ 2; server mode uji memakai ambang 1.

**c. Server** `api/lumi.js` → `api/_lib/inti.js`. Satu kode inti dipakai oleh Vercel, oleh `npm run dev` (plugin Vite), dan oleh Vitest. Mode `ai` aktif hanya jika `LUMI_MODE=ai` dan `OPENROUTER_API_KEY` ada. Jika tidak, mode `mock`. Rinciannya ada di API.md §0.

**d. Pengaman soal pretest** (`miripSoalInstrumen`): untuk tiap soal instrumen, kumpulkan angka di teks soal, kunci jawaban, dan kuadratnya. Pesan yang memuat ≥ 2 angka dari **satu** soal yang sama tidak dikirim ke AI (pencarian linear).
