# ASSESSMENT — PythaPals

Rancangan evaluasi pembelajaran dan bank soal · Versi 0.2 · Selaras dengan PRD.md v0.2

> ⚠️ **Status instrumen**
> - **Bagian 2 (Instrumen Pretest–Posttest)** disusun oleh pemilik proyek (Maila Andira Putri) dalam dokumen *Tabel Soal dan Kisi-kisi Jawaban Mathematical Literacy*. Teksnya disalin **apa adanya** ke `src/data/instrumen.js`. Belum ada keterangan validasi.
> - **Bagian 3 (Bank Soal Latihan)** adalah **DRAF buatan Claude** dan perlu ditinjau sebelum dipakai di luar latihan.
> - Tidak ada instrumen di dokumen ini yang disebut "tervalidasi".

## 1. Indikator Literasi Matematika

| Kode | Indikator | Deskripsi (dari kisi-kisi) | Soal instrumen |
|---|---|---|---|
| LM-R | Mathematical Reasoning | Mengidentifikasi hubungan matematis, membandingkan alternatif, memberikan alasan, menentukan keputusan | 1 |
| LM-F | Formulating Situations Mathematically | Mengidentifikasi informasi relevan, menentukan besaran, menerjemahkan situasi nyata menjadi model matematika | 2 |
| LM-E | Employing Mathematical Concepts, Facts, and Procedures | Memilih serta menggunakan konsep, operasi, prosedur, dan strategi untuk memperoleh solusi | 3 |
| LM-I | Interpreting, Applying, and Evaluating Mathematical Outcomes | Menafsirkan hasil dalam konteks, menilai kewajaran, mengambil keputusan | 4 |

## 2. Instrumen Pretest–Posttest (asli, milik pemilik proyek)

Pretest dan posttest memakai **4 soal yang sama**. Skor maksimum rubrik = 6 per soal, total **24**. Nilai = (skor ÷ 24) × 100.

| No | Judul | Indikator | Kunci jawaban akhir | Skor per tahap |
|---|---|---|---|---|
| 1 | Memilih Rangka Penyangga yang Tepat | LM-R | Rangka A (6, 8, 10) | 1, 2, 1, 1, 1 |
| 2 | Menentukan Panjang Jalur Diagonal Lapangan | LM-F | 15 meter | 1, 1, 1, 1, 1, 1 |
| 3 | Menentukan Bilangan Tripel Pythagoras | LM-E | 26 dm; termasuk tripel | 1, 2, 2, 1 |
| 4 | Memeriksa Kesalahan dalam Menentukan Tripel Pythagoras | LM-I | Tidak benar; sisi miring 25 | 1, 1, 1, 1, 1, 1 |

Teks soal dan kriteria rubrik lengkap ada di `src/data/instrumen.js` (sama persis dengan dokumen asli).

### Cara penilaian di aplikasi

| Bagian | Cara | Kapan terlihat |
|---|---|---|
| **Jawaban akhir** (kolom tambahan aplikasi, 6 kolom total) | Dicek otomatis | Jumlah benar terlihat setelah mengumpulkan |
| **Uraian** | Tidak dinilai otomatis | — |
| **Rubrik** | Siswa mencentang tahap yang benar → **skor penilaian diri** (diberi label jelas, bukan nilai guru) | Hanya setelah **posttest** |
| **Kunci per soal** | Tanda ✓/✗ per kolom | Hanya setelah **posttest**, agar pretest tidak membocorkan kunci |
| **File jawaban (.txt)** | Diunduh siswa, diserahkan ke guru untuk dinilai dengan rubrik | Pretest & posttest |

**Catatan:** kolom jawaban akhir (mis. "Rangka yang dipilih", "Panjang jalur diagonal") adalah **tambahan bentuk isian**, bukan perubahan soal. [perlu konfirmasi]

## 3. Bank Soal Latihan (DRAF Claude)

Semua angka sengaja **berbeda** dari instrumen. Semua kunci sudah dihitung ulang dan diuji.

### Level 1 — Pemahaman Konsep (pilihan ganda)

| No | Soal | Kunci | Alasan |
|---|---|---|---|
| 1.1 | Pada segitiga siku-siku, sisi miring adalah … | Sisi di depan sudut siku-siku | Sisi terpanjang, berhadapan dengan 90° |
| 1.2 | Nilai 7² adalah … (14 / 49 / 9 / 77) | 49 | 7 × 7, bukan 7 × 2 |
| 1.3 | Kelompok tripel: 3,4,6 / 5,12,13 / 6,7,8 / 2,3,4 | 5, 12, 13 | 25 + 144 = 169 = 13² |
| 1.4 | BUKAN tripel: 3,4,5 / 8,15,17 / 20,21,29 / 6,9,12 | 6, 9, 12 | 36 + 81 = 117 ≠ 144 |
| 1.5 | Pada 8, 15, 17, nilai c adalah … | 17 | c = bilangan terbesar |
| 1.6 | Langkah pertama memeriksa 12, 5, 13 | Menentukan bilangan terbesar sebagai c | Urutkan dulu |

### Level 2 — Perhitungan (isian angka + diagnosis)

| No | Soal | Kunci |
|---|---|---|
| 2.1 | 5² + 12² | 169 |
| 2.2 | Sisi siku-siku 8 dan 15, sisi miring? | 17 |
| 2.3 | a = 9, b = 40, c? | 41 |
| 2.4 | Tangga: tinggi 4 m, kaki 3 m dari dinding, panjang tangga? | 5 m |
| 2.5 | Sisi siku-siku 20 dan 21, sisi miring? | 29 |
| 2.6 | Layar tablet 16 cm × 30 cm, diagonal? | 34 cm |

Diagnosis kesalahan yang dikenali (lihat ARCHITECTURE.md §6): menjumlahkan tanpa mengkuadratkan, kuadrat dikira ×2, lupa mengakarkan, mengurangkan kuadrat, mengkuadratkan (a + b).

### Level 3 — Soal Cerita (kerangka 5 langkah)

| No | Indikator | Soal | Kunci |
|---|---|---|---|
| 3.1 | LM-R | Bingkai layang-layang P: 5, 12, 13; Q: 5, 12, 14 | P |
| 3.2 | LM-F | Taman 24 m × 7 m, jalan setapak diagonal | 25 m |
| 3.3 | LM-E | Penyangga rak, sisi siku-siku 15 cm & 20 cm | 25 cm; tripel |
| 3.4 | LM-I | Rani: 8, 15, 18 tripel? | Tidak benar; 17 |

Penilaian Level 3: jawaban akhir dicek otomatis; kerangka 5 langkah adalah coret-coretan dan tidak dinilai.

### Skor latihan

Skor diambil dari **jawaban pertama** setiap soal. Siswa tetap boleh memperbaiki jawaban setelahnya untuk belajar, tetapi skornya tidak berubah.

## 4. Pencapaian

- **Bintang** (0–3 per permainan per level, maks. 27): ≥ 90% benar = 3, ≥ 70% = 2, ≥ 50% = 1. Tidak dihitung dalam nilai.
- **Lencana** (8): Jago Kuadrat, Langkah Pertama, Tuntas Materi, Penjelajah Tripel, Latihan Sempurna, Pemain Andal, Siap Belajar (pretest), Petualang Tuntas (posttest).
